export function generateUniqueId() {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `${timestamp}-${random}`;
}

export function sortRank(data: Score[]) {
  const dataSort = data.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }

    return a.time - b.time;
  });

  return dataSort;
}
