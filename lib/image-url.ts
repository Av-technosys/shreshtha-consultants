export function imageUrl(path: string) {
  return `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL ?? ""}${path}`;
}
