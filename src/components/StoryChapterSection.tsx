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
			className={`w-full min-w-0 overflow-hidden rounded-3xl shadow-sm ${toneClasses[chapter.tone]}`}
			aria-labelledby={titleId}
		>
			<div className="grid min-w-0 grid-cols-1 md:gird-cols-[minmax(0,2fr)_minmax(0,3fr)]">
				<figure className="relative min-w-0 overflow-hidden bg-sage-light">
					{imageUrl ? (
						<img
							src={imageUrl}
							alt={chapter.imageAlt}
							loading="lazy"
							decoding="async"
							className="aspect-16/10 w-full object-cover md:aspect-auto md:h-full md:min-h-80"
						/>
					) : (
						<div
							className={`aspect-16/10 w-full md:aspect-auto md:h-full md:min-h-80 ${
								hasImageError ? "bg-stone-200" : "animate-pulse bg-sage-light"
							}`}
							aria-hidden="true"
						/>
					)}

					<figcaption className="absolute inset-x-0 bottom-0 bg-black/60 px-4 py-2 text-sm text-white">
						{chapter.caption}
					</figcaption>
				</figure>

				<div className="min-w-0 p-6 sm:p-8 md:flex md:flex-col md:justify-center lg:p-10">
					<p className="text-xs font-semibold uppercase leading-relaxed tracking-[0.18em] text-accent-color sm:text-sm">
						{chapter.eyebrow}
					</p>
					<h2
						id={titleId}
						className="mt-2 break-normal font-serif text-3xl leading-tight text-title-color sm:text-4xl"
					>
						{chapter.title}
					</h2>
					<div className="mt-4 space-y-3">
						{chapter.narrative.map((paragraph: string, index: number) => (
							<p
								key={`${chapter.id}-paragraph-${index}`}
								className="wrap-break-word text-base leading-relaxed text-gray-700"
							>
								{paragraph}
							</p>
						))}
					</div>

					{chapter.sensitive ? (
						<p className="mt-5 rounded-xl bg-white/50 px-4 py-3 text-sm italic leading-relaxed text-muted-color">
							This chapter contains a sensitive memorial image.
						</p>
					) : null}
				</div>
			</div>
		</article>
	);
}
