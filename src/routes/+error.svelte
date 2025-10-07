<script>
	import { page } from '$app/stores'
</script>

<main>
	<h1>Error</h1>

	<p>
		{$page.status}: {$page.error.message}
	</p>
</main>
