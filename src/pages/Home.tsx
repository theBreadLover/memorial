import { useEffect, useState } from "react";
import { getImageByRole } from "../utils/images.ts";
import StoryMap from "../components/StoryMap.tsx";
import { getSignedUrl } from "../utils/imageStore.ts";

const portraitImage = getImageByRole("portrait");

export default function Home() {
	const [portraitUrl, setPortraitUrl] = useState<string | null>(null);

	useEffect(() => {
		if (!portraitImage) {
			return;
		}

		getSignedUrl(portraitImage.path)
			.then(setPortraitUrl)
			.catch(() => setPortraitUrl(null));
	}, []);

	return (
		<>
			<header className="relative max-w-2xl mx-auto mb-10" role="banner">
				<h1
					id="memorial-title"
					className="text-2xl sm:text-3xl font-semibold tracking-[0.25em] sm:tracking-[0.3em] uppercase text-accent-color text-center"
				>
					In Memory Of
				</h1>

				<figure className="mt-6 sm:mt-8 flex flex-col items-center">
					<div className="portrait-ring">
						{portraitUrl ? (
							<img
								src={portraitUrl}
								alt={portraitImage?.alt ?? "Portrait of Edwin Hernandez"}
								width={160}
								height={160}
								fetchPriority="high"
								decoding="async"
								className="w-full h-full rounded-full object-cover border-4 border-white shadow-xs"
							/>
						) : (
							<div
								className="w-full h-full rounded-full bg-sage-light animate-pulse border-4 border-white"
								aria-hidden="true"
							/>
						)}
					</div>
					<figcaption className="sr-only">Edwin Hernandez</figcaption>
				</figure>

				<p
					className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal mt-4 text-title-color text-center"
					aria-label="Person's name"
				>
					Edwin Hernandez
				</p>
				<time
					className="block mt-2 text-sm sm:text-base tracking-wide text-muted-color text-center"
					dateTime="2006 - 2025"
				>
					2006 - 2025
				</time>
			</header>

			<StoryMap />

			{/* Memories Section */}
			<section className="section-container" aria-labelledby="memories-title">
				<h2 id="memories-title" className="section-title">
					Favorite Memories
				</h2>
				<ul className="list-disc pl-4 text-slate-600 space-y-2">
					<li>Going to the gym together.</li>
					<li>
						Edwin telling about his progress on his goal to get a new bike.
					</li>
					<li>Going to ice-skate every weekend.</li>
				</ul>
			</section>
		</>
	);
}
