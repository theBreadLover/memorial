import StoryChapterSection from "./StoryChapterSection.tsx";
import storyChapters from "../data/story.ts";
import type { StoryChapter } from "../types/story.ts";

export default function StoryMap() {
	const orderedChapters: StoryChapter[] = [...storyChapters].sort(
		(firstChapter: StoryChapter, secondChapter: StoryChapter) =>
			firstChapter.order - secondChapter.order,
	);

	return (
		<section
			className="mx-auto mb-16 w-full min-w-0 max-w-5xl px-4 sm:mb-20 sm:px-6 lg:mb-24"
			aria-labelledby="story-map-title"
		>
			<header className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
				<p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-color">
					His Story
				</p>

				<h2
					id="story-map-title"
					className="mt-3 font-serif text-4xl text-title-color sm:text-5xl"
				>
					Remembering Edwin
				</h2>

				<p className="mt-4 leading-relaxed text-muted-color">
					A collection of moments, experiences, and memories shared by the
					people whose lives he touched.
				</p>
			</header>

			<div className="w-full min-w-0 space-y-8 sm:space-y-10 lg:space-y-14">
				{orderedChapters.map((chapter: StoryChapter) => (
					<StoryChapterSection key={chapter.id} chapter={chapter} />
				))}
			</div>
		</section>
	);
}
