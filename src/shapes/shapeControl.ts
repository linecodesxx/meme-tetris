

export function rotateShape(shape: number[][]): number[][] {
  const rows = shape.length;
  const cols = shape[0]?.length || 0;
  const size = Math.max(rows, cols); // Размер квадрата (обычно 4 для тетриса)
  const padded = Array.from({ length: size }, () => Array(size).fill(0));

  // Заполняем паддингом (центрируем фигуру)
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      padded[y][x] = shape[y][x];
    }
  }

  // Вращаем по часовой стрелке
  const rotated = Array.from({ length: size }, () => Array(size).fill(0));
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      rotated[y][x] = padded[size - 1 - x][y];
    }
  }

  return rotated;
}