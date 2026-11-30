export const categories = [
  { id: 'learning', label: 'Aprendizaje' },
  { id: 'work', label: 'Trabajo' },
  { id: 'personal', label: 'Personal' },
] as const satisfies readonly { id: string; label: string }[];

export type CategoryId = (typeof categories)[number]['id'];
export type Collection = Readonly<{
  id: string;
  title: string;
  category: CategoryId;
}>;

export function renameCollection(
  collection: Collection,
  title: string,
): Collection {
  return { ...collection, title };
}

export function categoryLabel(category: CategoryId): string {
  const found = categories.find((item) => item.id === category);

  if (!found) {
    throw new Error('Categoría desconocida');
  }

  return found.label;
}
