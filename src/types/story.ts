export type StoryChapterTone = "warm" | "joyful" | "reflective" | "memorial";

export type StoryChapter = {
	id: string;
	order: number;
	eyebrow: string;
	title: string;
	narrative: string[];
	imagePath: string;
	imageAlt: string;
	caption?: string;
	period?: string;
	location?: string;
	tone: StoryChapterTone;
	relatedImageIds?: string[];
	relatedTributeIds?: string[];
	sensitive?: boolean;
};

export type MemorialImageRole = "portrait" | "story" | "gallery" | "closing";

export type MemorialImage = {
	id: string;
	path: string;
	alt: string;
	caption: string;
	role: MemorialImageRole;
	sensitive?: boolean;
};
