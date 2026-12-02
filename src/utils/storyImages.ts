import type { MemorialImage } from "../types/story.ts";
import images from "./images.ts";

export function getStoryImages(imageIds: string[]): MemorialImage[] {
	const requestedIds: Set<string> = new Set(imageIds);

	return images.filter((image: MemorialImage) => requestedIds.has(image.id));
}
