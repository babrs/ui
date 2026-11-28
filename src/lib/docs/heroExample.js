/**
 * Пример для живой песочницы на главной. Вынесен в JS-модуль,
 * потому что внутри <script> Svelte нельзя писать закрывающий тег скрипта.
 */
export const heroCode = `<script>
	import { Badge, toast } from '$lib/index.js';
	let count = $state(0);
</script>

<div class="flex flex-wrap items-center gap-3">
	<button class="button button_primary" onclick={() => { count++; toast.success('Клик', 'Нажатий: ' + count); }}>
		Нажать
	</button>
	<Badge tone="primary" dot>нажатий: {count}</Badge>
</div>

<style>
	.flex { align-items: center; }
</style>`;
