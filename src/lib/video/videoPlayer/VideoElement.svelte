<script>
	let { src, element = $bindable() } = $props()
</script>

<div class="video-element-container">
	<video bind:this={element} {src} class="video-element" controls />
</div>

<style>
	.video-element-container {
		width: 100%;
		height: 100%;
		max-height: 100%;
	}

	.video-element {
		display: block;

		width: 100%;
		height: 100%;
		max-width: 100%;
		max-height: 100%;

		object-fit: contain;
	}
</style>
