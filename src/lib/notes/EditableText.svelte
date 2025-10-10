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
	let paraHeight = $state(0)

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
	<textarea
		class={inputClasses}
		bind:this={input}
		bind:value
		onfocusout={endEditing}
		style:height="{paraHeight}px"
		style:display={editing ? 'block' : 'none'} />
	<p
		bind:clientHeight={paraHeight}
		bind:this={output}
		class={outputClasses}
		class:placeholder={!value}
		onclick={startEditing}
		style:opacity={editing ? '0' : '1'}>
		{value ? value : placeholder}
	</p>
</div>

<style>
	.editable-text {
		position: relative;

		container-type: inline-size;
		container-name: page-wrapper;

		min-height: 2rem;
	}

	textarea,
	p {
		display: inline-block;
		width: 100cqw;
		margin: 0;
		margin-top: 0.5rem;

		font-size: 1rem;
	}

	textarea {
		position: absolute;
		top: 0;
		left: 0;
	}

	p {
	}

	.placeholder {
		color: grey;
		font-style: italic;
	}
</style>
