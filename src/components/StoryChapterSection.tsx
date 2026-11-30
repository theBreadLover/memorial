import { useEffect, useState } from "react";
import type { StoryChapter, StoryChapterTone } from "../types/story.ts";
import { getSignedUrl } from "../utils/imageStore.ts";

type StoryChapterSectionProps = {
	chapter: StoryChapter;
};

const toneClasses: Record<StoryChapterTone, string> = {
	warm: "bg-amber-50",
	joyful: "bg-rose-50",
	reflective: "bg-slate-50",
	memorial: "bg-stone-100",
};

export default function StoryChapterSection({
	chapter,
}: StoryChapterSectionProps) {
	const [imageUrl, setImageUrl] = useState<string | null>(null);
	const [hasImageError, setHasImageError] = useState<boolean>(false);

	useEffect(() => {
		let isActive: boolean = true;

		getSignedUrl(chapter.imagePath)
			.then((signedUrl: string | null) => {
				if (isActive) {
					setImageUrl(signedUrl);
				}
			})
			.catch(() => {
				setHasImageError(true);
			});

		return () => {
			isActive = false;
		};
	}, [chapter.imagePath]);

	const titleId = `story-chapter-${chapter.id}`;

	return (
		<article
			id={chapter.id}
			className={`overflow-hidden rounded-3xl shadow-sm ${toneClasses[chapter.tone]}`}
			aria-labelledby={titleId}
		>
			<div className="grid gap-0 md:grid-cols-2">
				<figure className="relative min-h-72 overflow-hidden bg-sage-light">
					{imageUrl ? (
						<img
							src={imageUrl}
							alt={chapter.imageAlt}
							loading="lazy"
							decoding="async"
							className="h-full min-h-72 w-full object-cover"
						/>
					) : (
						<div
							className={`h-full min-h-72 w-full ${
								hasImageError ? "bg-stone-200" : "animate-pulse bg-sage-light"
							}`}
							aria-hidden="true"
						/>
					)}

					<figcaption className="absolute inset-x-0 bottom-0 bg-black/55 px-4 py-3 text-sm text-white">
						{chapter.caption}
					</figcaption>
				</figure>

				<div className="flex flex-cols justify-center p-6 sm:p-8 lg:p-10">
					<p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-color">
						{chapter.eyebrow}
					</p>
					<h2
						id={titleId}
						className="mt-3 font-serif text-3xl text-title-color sm:text-4xl"
					>
						{chapter.title}
					</h2>
					<div className="m-5 space-y-4">
						{chapter.narrative.map((paragraph: string) => (
							<p key={paragraph} className="leading-relaxed text-gray-700">
								{paragraph}
							</p>
						))}
					</div>

					{chapter.sensitive ? (
						<p className="mt-6 text-sm italic text-muted-color">
							This chapter contains a sensitive memorial image.
						</p>
					) : null}
				</div>
			</div>
		</article>
	);
}
