<script context="module">
	import { writable } from 'svelte/store'

	function autoPopulate(data) {
		if (!data.id) data.id = crypto.randomUUID()
		if (!data.timeStamp) data.timeStamp = ''
		if (!data.quote) data.quote = ''
		if (!data.description) data.description = ''
		if (!data.meaning) data.meaning = ''
	}
</script>

<script>
	import { slide } from 'svelte/transition'
	import { getContext } from 'svelte'
	import EditableText from './EditableText.svelte'

	const openedNoteStore = getContext('opened-note-store')

	let { data = $bindable() } = $props()
	autoPopulate(data)

	let isOpen = $derived($openedNoteStore?.id === data.id)
	let quote = $state(data.quote)
	let description = $state(data.description)
	let meaning = $state(data.meaning)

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

	const animeSettings = {
		duration: 150,
	}

	$effect(() => (data.quote = quote))
	$effect(() => (data.description = description))
	$effect(() => (data.meaning = meaning))
</script>

<div class="note">
	<div class="note-header" onclick={openClose}>
		<span class="time-stamp">
			{#if data.timeStamp}
				{data.timeStamp}
			{:else}
				{data.id}
			{/if}
		</span>
	</div>

	{#if isOpen}
		<div class="note-data" transition:slide={animeSettings}>
			<EditableText
				bind:text={quote}
				placeholder="Add quote..."
				inputClasses="note-quote"
				outputClasses="note-quote" />

			<EditableText bind:text={description} placeholder="Add description..." />

			<EditableText bind:text={meaning} placeholder="Add meaning..." />
		</div>
	{/if}
</div>

<style>
	.note {
		width: 100%;
	}

	.note-header {
		display: flex;
		align-items: center;

		padding: 0 0.5rem;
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
</style>
