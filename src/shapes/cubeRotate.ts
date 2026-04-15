import * as THREE from "three";

import { pieceBlocksPool } from "./fieldBlocksPool";
import { ROWS } from "../core/config";
import { toSceneY } from "../core/helper";

export function createPieceGroup(pieceX: number, pieceY: number): THREE.Group {
    const blockGroup = new THREE.Group();

    // Устанавливаем центр группы в позицию фигуры
    blockGroup.position.set(pieceX + 0.5, toSceneY(ROWS, pieceY) - 0.5, 0);

    pieceBlocksPool.forEach((block) => {
        if (block.visible) {
            // Вычисляем локальные координаты относительно центра группы
            const localX = block.position.x - blockGroup.position.x;
            const localY = block.position.y - blockGroup.position.y;
            block.position.set(localX, localY, 0);

            // Добавляем только видимые блоки в группу
            blockGroup.add(block);
        }
        // Невидимые блоки не добавляем
    });

    return blockGroup;
}

