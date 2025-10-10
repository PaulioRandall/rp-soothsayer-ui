<script>
	import { getContext } from 'svelte'
	import HtmlVideo from './HtmlVideo.js'

	const htmlVideoStore = getContext('html-video-store')

	let { src } = $props()
	let element = $state(null)

	$effect(() => {
		if (element) {
			htmlVideoStore.set(new HtmlVideo(element))
		} else {
			htmlVideoStore.set(null)
		}
	})
</script>

<div class="html-video">
	{#if src}
		<video bind:this={element} {src} class="html-video-element" />
	{/if}
</div>

<style>
	.html-video {
		width: 100%;
		height: 100%;
		max-height: 100%;
	}

	.html-video-element {
		display: block;

		width: 100%;
		height: 100%;
		max-width: 100%;
		max-height: 100%;

		object-fit: contain;
	}
</style>
