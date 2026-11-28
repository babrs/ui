<script>
	import { page } from '$app/state';
	import DocLayout from '../../__components/DocLayout/DocLayout.svelte';

	const slug = $derived(page.params.slug);
</script>

<DocLayout layer="attachments" {slug} />
