<script context="module">
	function autoPopulate(data) {
		if (!data.id) data.id = crypto.randomUUID()
		if (!data.timeSeconds) data.timeSeconds = 0
		if (!data.timeStamp) data.timeStamp = ''
		if (!data.quote) data.quote = ''
		if (!data.description) data.description = ''
	}
</script>

<script>
	import { slide } from 'svelte/transition'
	import { getContext } from 'svelte'
	import EditableText from './EditableText.svelte'

	const htmlVideoStore = getContext('html-video-store')
	const notesStore = getContext('notes-store')
	const openedNoteStore = getContext('opened-note-store')

	let { data = $bindable() } = $props()
	autoPopulate(data)

	let isOpen = $derived($openedNoteStore?.id === data.id)
	let quote = $state(data.quote)
	let description = $state(data.description)

	function openClose() {
		if ($openedNoteStore?.id === data.id) {
			$openedNoteStore = null
		} else {
			$openedNoteStore = data
		}
	}

	function updateNote() {
		data = data
	}

	function gotoTimeStamp(event) {
		event.stopPropagation()
		$htmlVideoStore.element.currentTime = data.timeSeconds
		$htmlVideoStore.element.pause()
		$openedNoteStore = data
	}

	function playFromTimeStamp(event) {
		event.stopPropagation()
		$htmlVideoStore.element.currentTime = data.timeSeconds
		$htmlVideoStore.element.play()
		$openedNoteStore = data
	}

	function deleteNote() {
		event.stopPropagation()
		const i = $notesStore.indexOf(data)

		if (i > -1) {
			notesStore.update((notes) => {
				notes.splice(i, 1)
				return notes
			})
		}
	}

	const animeSettings = {
		duration: 150,
	}

	$effect(() => (data.quote = quote))
	$effect(() => (data.description = description))
</script>

<div class="note">
	<div class="note-header" onclick={openClose}>
		<button class="goto-vid-button" onclick={gotoTimeStamp}> ⏸ </button>
		<button class="goto-vid-button" onclick={playFromTimeStamp}> ▶ </button>
		<span class="time-stamp">
			{#if data.timeStamp}
				{data.timeStamp}
			{:else}
				{data.id}
			{/if}
		</span>
		<span style:flex-grow="1">&nbsp;</span>
		<button class="delete-note-button" onclick={deleteNote}>🗑</button>
	</div>

	{#if isOpen}
		<div class="note-data" transition:slide={animeSettings}>
			<EditableText
				bind:text={quote}
				placeholder="Add quote..."
				inputClasses="note-quote"
				outputClasses="note-quote" />

			<EditableText bind:text={description} placeholder="Add description..." />
		</div>
	{/if}
</div>

<style>
	.note {
		overflow: hidden;
	}

	.note-header {
		display: flex;
		align-items: center;

		column-gap: 0.5rem;

		padding: 0 0.25rem;
		height: 40px;

		cursor: pointer;

		background: lightgrey;
		border-bottom: 1px solid black;
	}

	.note-data {
		padding: 0 0.5rem 0.75rem 0.5rem;
	}

	.note-data :global(.note-quote) {
		font-style: italic;

		&:before {
			content: '"';
		}

		&:after {
			content: '"';
		}
	}

	.goto-vid-button,
	.delete-note-button {
		font-size: 1.1rem;

		background: #222;
		color: #eee;

		&:hover {
			background: #444;
			text-shadow: 0 0 2px #eee;
		}

		min-width: 1.5rem;
		border-radius: 5px;

		cursor: pointer;
	}
</style>
