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
		height: 100%;
		min-height: 100%;
		overflow-y: auto;
	}
</style>
