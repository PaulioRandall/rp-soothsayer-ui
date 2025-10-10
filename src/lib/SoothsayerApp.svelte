<script>
	import { setContext } from 'svelte'
	import { writable } from 'svelte/store'

	import { Video } from './video'
	import { Notes } from './notes'
	import AdjustableSplitScreen from './AdjustableSplitScreen'

	setContext('html-video-store', writable())
</script>

<main>
	<div class="main-layout">
		<AdjustableSplitScreen left={Video} right={Notes} />
	</div>
</main>

<style>
	main {
		margin: 0;
		padding: 0;

		width: 100vw;
		height: 100vh;
	}

	.main-layout {
		height: 100%;
		width: 100%;

		max-height: 100%;
		max-width: 100%;

		overflow: hidden;
	}
</style>
