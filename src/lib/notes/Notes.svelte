<script>
	import { getContext } from 'svelte'
	import Note from './Note.svelte'

	const notesStore = getContext('notes-store')
</script>

<div class="notes">
	{#each $notesStore as data (data.id)}
		<Note {data} />
	{/each}
</div>

<style>
	.notes {
		flex: 0 0 400px;
		min-height: 100%;

		overflow-x: hidden;
		overflow-y: scroll;
	}
</style>
