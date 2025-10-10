<script>
	import { tick } from 'svelte'

	let {
		text = $bindable(''),
		placeholder = '',
		inputClasses = '',
		outputClasses = '',
	} = $props()

	let editing = $state(false)
	let input = $state(null)
	let output = $state(null)
	let value = $state(text ? text : '')

	async function startEditing(event) {
		event.stopPropagation()

		editing = true

		await tick()
		input.focus()
	}

	function endEditing() {
		editing = false
		input.blur()
	}

	$effect(() => {
		text = value
	})
</script>

<div class="editable-text">
	<input
		type="text"
		class={inputClasses}
		bind:this={input}
		bind:value
		onfocusout={endEditing}
		style:display={editing ? 'block' : 'none'} />
	<p
		bind:this={output}
		class={outputClasses}
		class:placeholder={!value}
		onclick={startEditing}
		style:display={editing ? 'none' : 'block'}>
		{value ? value : placeholder}
	</p>
</div>

<style>
	.editable-text {
	}

	input,
	p {
		height: 2rem;
		margin: 0;
		margin-top: 0.5rem;
		padding: 0.25rem;
	}

	.placeholder {
		color: grey;
		font-style: italic;
	}
</style>
