import { useEffect, useState } from "react";
import type {
	MemorialImage,
	StoryChapter,
	StoryChapterTone,
} from "../types/story.ts";
import { getSignedUrl } from "../utils/imageStore.ts";
import { getStoryImages } from "../utils/storyImages.ts";

type StoryChapterSectionProps = {
	chapter: StoryChapter;
};

type ResolvedStoryImage = {
	image: MemorialImage;
	url: string;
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
	const [relatedImages, setRelatedImages] = useState<ResolvedStoryImage[]>([]);
	const [isSensitiveImageVisible, setIsSensitiveImageVisible] =
		useState<boolean>(false);

	const shouldHideImage: boolean =
		chapter.sensitive === true && !isSensitiveImageVisible;

	const imageContentId = `story-chapter-iamge-${chapter.id}`;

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

	useEffect(() => {
		let isActive: boolean = true;

		const additionalImages: MemorialImage[] = getStoryImages(
			chapter.relatedImageIds,
		).filter((image: MemorialImage) => image.path !== chapter.imagePath);

		Promise.all(
			additionalImages.map(
				async (image: MemorialImage): Promise<ResolvedStoryImage | null> => {
					try {
						const signedUrl: string | null = await getSignedUrl(image.path);

						if (!signedUrl) {
							return null;
						}

						return {
							image,
							url: signedUrl,
						};
					} catch {
						return null;
					}
				},
			),
		).then((resolvedImages: Array<ResolvedStoryImage | null>) => {
			if (!isActive) {
				return;
			}

			const availableImages: ResolvedStoryImage[] = resolvedImages.filter(
				(image: ResolvedStoryImage | null): image is ResolvedStoryImage =>
					image !== null,
			);

			setRelatedImages(availableImages);
		});

		return () => {
			isActive = false;
		};
	}, [chapter.imagePath, chapter.relatedImageIds]);

	const titleId = `story-chapter-${chapter.id}`;

	return (
		<article
			id={chapter.id}
			className={`w-full min-w-0 overflow-hidden rounded-3xl shadow-sm ${toneClasses[chapter.tone]}`}
			aria-labelledby={titleId}
		>
			<div className="grid min-w-0 grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
				<figure
					id={imageContentId}
					className="relative min-w-0 overflow-hidden bg-sage-light"
				>
					{shouldHideImage ? (
						<div className="flex aspect-16/10 w-full flex-col items-center justify-center bg-linen px-6 text-center md:h-full md:min-h-80 md:aspect-auto">
							<p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-color">
								Sensitive memorial image
							</p>

							<p className="mt-3 max-w-sm leading-relaxed text-muted-color">
								This chapter includes an image connected to the accident. You
								can choose whether to view it.
							</p>

							<button
								type="button"
								aria-expanded={isSensitiveImageVisible}
								aria-controls={imageContentId}
								className="mt-5 rounded-full bg-accent-color px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-color"
								onClick={() => {
									setIsSensitiveImageVisible(true);
								}}
							>
								Reveal image
							</button>
						</div>
					) : imageUrl ? (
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
				</div>
			</div>
			{relatedImages.length > 0 ? (
				<div
					className="grid grid-cols-2 gap-3 border-t border-black/5 p-3 sm:gap-4 sm:p-4 md:grid-cols-3"
					aria-label={`Related images for ${chapter.title}`}
				>
					{relatedImages.map(({ image, url }: ResolvedStoryImage) => (
						<figure
							key={image.id}
							className="relative min-w-0 overflow-hidden rounded-2xl bg-sage-light"
						>
							<img
								src={url}
								alt={image.alt}
								loading="lazy"
								decoding="async"
								width={800}
								height={600}
								className="aspect-4/3 w-full object-cover"
							/>

							<figcaption className="absolute inset-x-0 bottom-0 bg-black/60 px-3 py-2 text-xs leading-snug text-white sm:text-sm">
								{image.caption}
							</figcaption>
						</figure>
					))}
				</div>
			) : null}
		</article>
	);
}
