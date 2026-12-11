import type { MemorialImage, MemorialImageRole } from "../types/story.ts";

const images = [
	{
		id: "image_1",
		path: "curated/image1.jpg",
		alt: "The day I met Edwin",
		caption: "The day I met him",
		role: "story",
	},
	{
		id: "image_2",
		path: "curated/image2.jpg",
		alt: "Edwin with his motorcycle",
		caption: "Edwin with his bike",
		role: "portrait",
	},
	{
		id: "image_3",
		path: "curated/image3.jpg",
		alt: "Edwin ice-skating for the first time",
		caption: "First time ice-skating",
		role: "story",
	},
	{
		id: "image_4",
		path: "curated/image4.jpg",
		alt: "Edwin riding through Downtown",
		caption: "Riding through Downtown",
		role: "story",
	},
	{
		id: "image_5",
		path: "curated/image5.jpg",
		alt: "Edwin attending his first car meet",
		caption: "Attending his first car meet",
		role: "story",
	},
	{
		id: "image_6",
		path: "curated/image6.jpg",
		alt: "Edwin spending a night with his group of friends",
		caption: "Night with the group",
		role: "story",
	},
	{
		id: "image_7",
		path: "curated/image7.jpg",
		alt: "Edwin's helmet after the accident",
		caption: "His helmet after the accident",
		role: "story",
		sensitive: true,
	},
	{
		id: "image_8",
		path: "curated/image8.jpg",
		alt: "A memorial ride held in Edwin's honor",
		caption: "Memorial ride on his behalf",
		role: "closing",
	},
] satisfies MemorialImage[];

export function getImageByRole(
	role: MemorialImageRole,
): MemorialImage | undefined {
	return images.find((image) => image.role === role);
}

export default images;
