/**
 * Примеры для песочницы: код, который компилируется и запускается прямо в браузере.
 *
 * mode: 'svelte' — компилируется компилятором Svelte;
 *       'html'   — вставляется в изолированный iframe со стилями кита;
 *       'js'     — исполняется как обычный скрипт, вывод печатается в консоль песочницы.
 */

/** @typedef {{ id: string, title: string, description?: string, mode?: 'svelte' | 'html' | 'js', code: string }} Example */

/** @type {Record<string, Example[]>} */
export const examples = {
	'buttons': [
		{
			id: 'variants',
			title: 'Варианты',
			description: 'Шесть визуальных вариантов и четыре размера — всё это классы `.button_*`.',
			code: `<div class="flex flex-wrap gap-2">
	<button class="button button_primary">Основная</button>
	<button class="button button_secondary">Вторичная</button>
	<button class="button button_outline">Контурная</button>
	<button class="button button_ghost">Прозрачная</button>
	<button class="button button_danger">Опасная</button>
	<button class="button button_success">Успех</button>
</div>

<div class="flex flex-wrap gap-2 items-center">
	<button class="button button_primary button_sm">sm</button>
	<button class="button button_primary">md</button>
	<button class="button button_primary button_lg">lg</button>
	<button class="button button_primary button_xl">xl</button>
</div>`
		},
		{
			id: 'behaviour',
			title: 'Ссылка, загрузка, блок',
			description:
				'Ничего компонентного не нужно: ссылка — это `<a class="button">`, загрузка — класс `button_loading` (блокирует клики и показывает спиннер), блок на всю ширину — `button_block`.',
			code: `<script>
	let saving = $state(false);

	async function save() {
		saving = true;
		await new Promise((done) => setTimeout(done, 1500));
		saving = false;
	}
</script>

<div class="stack">
	<a class="button button_primary" href="https://svelte.dev" target="_blank" rel="noreferrer">Ссылка-кнопка</a>
	<button class="button button_primary" class:button_loading={saving} onclick={save}>Сохранить</button>
	<button class="button button_outline button_block">На всю ширину</button>
</div>`
		},
		{
			id: 'atom',
			title: 'Тот же вид без Svelte',
			description:
				'Ровно те же классы работают на обычном HTML — компонент не обязателен. Это и есть атомарный подход: стиль живёт в CSS, компонент добавляет только поведение.',
			mode: 'html',
			code: `<button class="button button_primary">Обычная кнопка</button>
<button class="button button_outline">Контурная</button>
<a class="button button_ghost" href="#">Ссылка</a>

<hr />

<!-- Тот же атом внутри своей разметки: переопределяем только нужное -->
<div style="display: flex; gap: 0">
	<button class="button button_primary" style="border-radius: 8px 0 0 8px">Назад</button>
	<button class="button button_primary" style="border-radius: 0 8px 8px 0">Вперёд</button>
</div>`
		}
	],

	'button-group': [
		{
			id: 'attached',
			title: 'Склейка',
			description:
				'Группа не создаёт кнопки — она назначает контекст и переопределяет стили вложенных `.button`.',
			code: `<script>
	import { ButtonGroup } from '$lib/index.js';
</script>

<ButtonGroup label="Период">
	<button class="button button_outline">День</button>
	<button class="button button_outline">Неделя</button>
	<button class="button button_outline">Месяц</button>
</ButtonGroup>

<ButtonGroup variant="primary" grow>
	<button class="button button_primary">Сохранить</button>
	<button class="button button_primary">Опубликовать</button>
</ButtonGroup>`
		}
	],

	'badge': [
		{
			id: 'tones',
			title: 'Тоны и размеры',
			code: `<script>
	import { Badge } from '$lib/index.js';
</script>

<div class="flex flex-wrap gap-2 items-center">
	<Badge>neutral</Badge>
	<Badge tone="primary">primary</Badge>
	<Badge tone="success">success</Badge>
	<Badge tone="warning">warning</Badge>
	<Badge tone="danger">danger</Badge>
	<Badge tone="info">info</Badge>
</div>

<div class="flex flex-wrap gap-2 items-center">
	<Badge size="sm" dot>в сети</Badge>
	<Badge tone="danger" dot label="3 ошибки" />
</div>`
		},
		{
			id: 'atom',
			title: 'Классом, без компонента',
			mode: 'html',
			code: `<span class="badge badge_primary badge_md">new</span>
<span class="badge badge_success badge_md">готово</span>
<span class="badge badge_danger badge_sm">ошибка</span>`
		}
	],

	'alert': [
		{
			id: 'types',
			title: 'Типы и закрытие',
			code: `<script>
	import { Alert } from '$lib/index.js';
	let visible = $state(true);
</script>

<Alert type="info" title="Черновик" text="Изменения сохраняются автоматически." />
<Alert type="success" title="Оплата прошла" text="Доступ откроется в течение минуты." />
{#if visible}
	<Alert
		type="warning"
		title="Истекает подписка"
		text="Через 3 дня доступ к отчётам закроется."
		dismissible
		onclose={() => (visible = false)}
	/>
{/if}`
		}
	],

	'avatar': [
		{
			id: 'sizes',
			title: 'Размеры, формы, статусы',
			code: `<script>
	import { Avatar } from '$lib/index.js';
</script>

<div class="flex gap-3 items-center">
	<Avatar size="xs" name="АП" />
	<Avatar size="sm" name="МК" />
	<Avatar size="md" name="ЕС" status="online" />
	<Avatar size="lg" name="Иван Петров" shape="square" />
	<Avatar size="xl" src="https://i.pravatar.cc/120?img=12" alt="Фото" status="busy" />
</div>`
		}
	],

	'card': [
		{
			id: 'media',
			title: 'Карточка с медиа',
			description: 'Слот `media` принимает любой сниппет: картинку, градиент, видео-постер.',
			code: `<script>
	import { Card } from '$lib/index.js';
</script>

<div class="grid-2">
	<Card elevated padding="lg">
		{#snippet media()}
			<div style="height:140px;background:linear-gradient(135deg, #7c5cff, #35d6a4)"></div>
		{/snippet}
		<h3>Планировщик</h3>
		<p>Собирает маршрут по вашим интересам.</p>
		<button class="button button_primary button_sm">Открыть</button>
	</Card>

	<Card interactive href="#" padding="md">
		<h3>Кликабельная карточка</h3>
		<p>Наведение и фокус — внутри самого компонента.</p>
	</Card>
</div>`
		}
	],

	'chat': [
		{
			id: 'full',
			title: 'Чат с быстрыми ответами',
			code: `<script>
	import { Chat } from '$lib/index.js';

	let messages = $state([{ role: 'ai', text: 'Чем помочь с поездкой?' }]);

	function send(text) {
		if (!text.trim()) return;
		messages = [...messages, { role: 'user', text }];
		setTimeout(() => {
			messages = [...messages, { role: 'ai', text: 'Записал: ' + text }];
		}, 600);
	}
</script>

<Chat
	title="Планировщик"
	status="онлайн"
	height={360}
	quickActions={['Подбери тур', 'Сравни цены', 'Где жить']}
	onsend={send}
	onquick={send}
>
	{#each messages as message, index (index)}
		<div class="chat-message chat-message_{message.role}">
			<div class="chat-message__bubble">{message.text}</div>
		</div>
	{/each}
</Chat>`
		}
	],

	'chat-bubble': [
		{
			id: 'roles',
			title: 'Реплики диалога',
			description: '`role` разводит сообщения по сторонам: ассистент слева, пользователь справа.',
			code: `<script>
	import { ChatBubble } from '$lib/index.js';
</script>

<div class="stack" style="align-items:stretch">
	<ChatBubble role="ai">Подобрал три варианта на май.</ChatBubble>
	<ChatBubble role="user">Покажи самый дешёвый</ChatBubble>
	<ChatBubble role="ai">Вот он — 82 000 ₽, вылет 12 мая.</ChatBubble>
</div>`
		}
	],

	'checkbox': [
		{
			id: 'basic',
			title: 'Связывание значения',
			code: `<script>
	import { Checkbox } from '$lib/index.js';
	let agree = $state(true);
</script>

<div class="stack">
	<Checkbox bind:checked={agree} label="Согласен с условиями" />
	<Checkbox bind:checked={agree}>Метка как сниппет</Checkbox>
	<Checkbox disabled label="Недоступный пункт" />
	<Checkbox checked={!agree} label="Инвертированный" />
	<p>Состояние: {agree}</p>
</div>`
		}
	],

	'confirm-modal': [
		{
			id: 'dialog',
			title: 'Диалог подтверждения',
			description:
				'Императивный вызов: `confirmDialog()` возвращает промис. Сам `<ConfirmModal />` монтируется один раз в layout.',
			code: `<script>
	import { confirmDialog, toast } from '$lib/index.js';

	async function remove() {
		const { ok, checked } = await confirmDialog({
			title: 'Удалить поездку?',
			message: 'Действие необратимо.',
			confirmText: 'Удалить',
			danger: true,
			checkboxLabel: 'Я понимаю последствия'
		});
		toast.info(ok ? 'Удалено' : 'Отменено', checked ? 'Флажок отмечен' : '');
	}
</script>

<button class="button button_danger" onclick={remove}>Удалить поездку</button>`
		}
	],

	'dropdown': [
		{
			id: 'menu',
			title: 'Меню действий',
			code: `<script>
	import { Dropdown, Icon, toast } from '$lib/index.js';

	const items = [
		{ id: 'edit', label: 'Редактировать', icon: 'settings', onSelect: () => toast.info('Правка') },
		{ id: 'copy', label: 'Дублировать', icon: 'copy', onSelect: () => toast.info('Копия') },
		{ id: 'sep', divider: true },
		{ id: 'del', label: 'Удалить', icon: 'trash', danger: true, onSelect: () => toast.error('Удалено') }
	];
</script>

<Dropdown {items} align="start">
	{#snippet trigger()}
		<span class="button button_outline button_md">Действия <Icon name="chevron-down" size={16} /></span>
	{/snippet}
</Dropdown>`
		}
	],

	'gallery-modal': [
		{
			id: 'gallery',
			title: 'Галерея по клику',
			code: `<script>
	import { gallery } from '$lib/index.js';

	const photos = [
		{ src: 'https://picsum.photos/id/1015/900/600', title: 'Река' },
		{ src: 'https://picsum.photos/id/1016/900/600', title: 'Каньон' },
		{ src: 'https://picsum.photos/id/1018/900/600', title: 'Долина' }
	];
</script>

<button class="button button_primary" onclick={() => gallery(photos, 0)}>Открыть галерею</button>`
		}
	],

	'icon': [
		{
			id: 'set',
			title: 'Набор иконок',
			description: 'Один SVG-компонент, имена — константы из `ICONS`, размер и толщина линии настраиваются.',
			code: `<script>
	import { Icon, ICONS } from '$lib/index.js';
	const names = Object.keys(ICONS).slice(0, 24);
</script>

<div class="flex flex-wrap gap-3 items-center">
	{#each names as name (name)}
		<span title={name} style="display:flex;flex-direction:column;align-items:center;gap:4px">
			<Icon {name} size={22} />
			<small>{name}</small>
		</span>
	{/each}
</div>`
		}
	],

	'input': [
		{
			id: 'states',
			title: 'Состояния поля',
			code: `<script>
	import { Input } from '$lib/index.js';
	let email = $state('');
</script>

<div class="stack">
	<Input label="Почта" placeholder="you@example.com" bind:value={email} hint="Пришлём подтверждение" />
	<Input label="Телефон" placeholder="+7 900 000-00-00" error="Неверный формат" />
	<Input label="Город" value="Казань" success="Доставка доступна" />
	<Input label="Недоступное" disabled value="—" />
	<p>Введено: {email || '—'}</p>
</div>`
		}
	],

	'modal': [
		{
			id: 'dialog',
			title: 'Модальное окно',
			code: `<script>
	import { Modal } from '$lib/index.js';
	let open = $state(false);
</script>

<button class="button button_primary" onclick={() => (open = true)}>Открыть окно</button>

<Modal bind:open title="Настройки поездки" description="Изменения применятся сразу." size="md">
	<p>Escape и клик по фону закрывают окно.</p>
	{#snippet footer()}
		<button class="button button_ghost" onclick={() => (open = false)}>Отмена</button>
		<button class="button button_primary" onclick={() => (open = false)}>Сохранить</button>
	{/snippet}
</Modal>`
		}
	],

	'product-card': [
		{
			id: 'grid',
			title: 'Карточка товара',
			code: `<script>
	import { ProductCard, toast } from '$lib/index.js';

	const products = [
		{
			id: 'maldives',
			eyebrow: 'Пляжный отдых',
			title: '7 дней на Мальдивах',
			description: 'Бунгало над водой и снорклинг',
			price: '118 000 ₽',
			oldPrice: '149 000 ₽',
			badge: 'Хит',
			image: 'https://picsum.photos/id/1004/600/400'
		},
		{
			id: 'alps',
			eyebrow: 'Горный туризм',
			title: '5 дней в Альпах',
			description: 'Маршруты по хребтам с гидом',
			price: '82 000 ₽',
			image: 'https://picsum.photos/id/1015/600/400'
		}
	];
</script>

<div class="grid-2">
	{#each products as product (product.id)}
		<ProductCard {...product}>
			{#snippet action()}
				<button class="button button_primary button_sm" onclick={() => toast.success(product.title)}>
					Забронировать
				</button>
			{/snippet}
		</ProductCard>
	{/each}
</div>`
		}
	],

	'profile-card': [
		{
			id: 'profile',
			title: 'Профиль со статистикой',
			code: `<script>
	import { ProfileCard } from '$lib/index.js';
</script>

<ProfileCard
	name="Анна Петрова"
	role="Путешественник"
	avatar="https://i.pravatar.cc/160?img=5"
	stats={[
		{ value: '127', label: 'поездок' },
		{ value: '48', label: 'стран' },
		{ value: '9', label: 'наград' }
	]}
/>`
		}
	],

	'radio': [
		{
			id: 'group',
			title: 'Группа выбора',
			code: `<script>
	import { Radio } from '$lib/index.js';
	let speed = $state('normal');
</script>

<Radio
	label="Скорость анимации"
	bind:value={speed}
	options={[
		{ value: 'slow', label: 'Медленно' },
		{ value: 'normal', label: 'Обычно' },
		{ value: 'fast', label: 'Быстро' }
	]}
/>
<p>Выбрано: {speed}</p>`
		}
	],

	'select': [
		{
			id: 'basic',
			title: 'Выпадающий список',
			code: `<script>
	import { Select } from '$lib/index.js';
	let city = $state('');
</script>

<div class="stack">
	<Select
		label="Город"
		placeholder="Выберите город"
		bind:value={city}
		options={[
			{ value: 'msk', label: 'Москва' },
			{ value: 'spb', label: 'Санкт-Петербург' },
			{ value: 'kzn', label: 'Казань' }
		]}
		hint="Влияет на стоимость доставки"
	/>
	<p>Код: {city || '—'}</p>
</div>`
		}
	],

	'stepper': [
		{
			id: 'guests',
			title: 'Счётчик',
			code: `<script>
	import { Stepper } from '$lib/index.js';
	let adult = $state(2);
	let child = $state(0);
</script>

<div class="flex flex-wrap gap-3">
	<Stepper label="Взрослые" bind:value={adult} min={1} max={8} />
	<Stepper label="Дети" bind:value={child} min={0} max={4} width="12rem" />
</div>

<p>Итого гостей: {adult + child}</p>`
		}
	],

	'switch': [
		{
			id: 'toggle',
			title: 'Переключатель',
			code: `<script>
	import { Switch } from '$lib/index.js';
	let notify = $state(true);
</script>

<div class="stack">
	<Switch bind:checked={notify} label="Уведомления о ценах" />
	<Switch checked={false} disabled label="Недоступный переключатель" />
	<p>Уведомления: {notify ? 'включены' : 'выключены'}</p>
</div>`
		}
	],

	'tabs': [
		{
			id: 'panel',
			title: 'Вкладки с панелями',
			code: `<script>
	import { Tabs } from '$lib/index.js';
	let active = $state('overview');
	const items = [
		{ id: 'overview', label: 'Обзор' },
		{ id: 'route', label: 'Маршрут' },
		{ id: 'budget', label: 'Бюджет', count: '3' }
	];
</script>

<Tabs {items} bind:active>
	{#snippet panel(id)}
		{#if id === 'overview'}
			Ключевые детали поездки.
		{:else if id === 'route'}
			Точки маршрута по дням.
		{:else}
			Расходы и лимиты.
		{/if}
	{/snippet}
</Tabs>`
		}
	],

	'tab-switcher': [
		{
			id: 'links',
			title: 'Переключатель-ссылки',
			code: `<script>
	import { TabSwitcher } from '$lib/index.js';
	const items = [
		{ id: 'all', href: '#all', label: 'Все' },
		{ id: 'active', href: '#active', label: 'Активные', count: '12' },
		{ id: 'archive', href: '#archive', label: 'Архив' }
	];
</script>

<TabSwitcher {items} active="active" sticky={false} />`
		}
	],

	'textarea': [
		{
			id: 'basic',
			title: 'Многострочное поле',
			code: `<script>
	import { Textarea } from '$lib/index.js';
	let message = $state('');
</script>

<Textarea
	label="Комментарий"
	placeholder="Что учесть при планировании?"
	rows={4}
	maxlength={280}
	bind:value={message}
	hint="До 280 символов"
/>
<p>{message.length} / 280</p>`
		}
	],

	'theme-toggle': [
		{
			id: 'toggle',
			title: 'Переключатель темы',
			description: 'Работает через модуль `theme`: пишет `data-theme` на `<html>` и запоминает выбор.',
			code: `<script>
	import { ThemeToggle, theme } from '$lib/index.js';
</script>

<div class="flex items-center gap-3">
	<ThemeToggle />
	<span>Режим: {theme.mode}, тема: {theme.resolved}</span>
</div>`
		}
	],

	'toast': [
		{
			id: 'types',
			title: 'Уведомления',
			description: '`toast` — императивное API, а `<Toast />` монтируется один раз в layout.',
			code: `<script>
	import { toast } from '$lib/index.js';
</script>

<div class="flex flex-wrap gap-2">
	<button class="button button_success" onclick={() => toast.success('Готово', 'Поездка сохранена')}>Успех</button>
	<button class="button button_danger" onclick={() => toast.error('Ошибка', 'Не удалось отправить')}>Ошибка</button>
	<button class="button button_outline" onclick={() => toast.warning('Внимание', 'Осталось 3 дня')}>Предупреждение</button>
	<button class="button button_ghost" onclick={() => toast.info('Подсказка', 'Можно свайпнуть')}>Инфо</button>
</div>`
		}
	],

	'tooltip': [
		{
			id: 'placement',
			title: 'Подсказки',
			code: `<script>
	import { Tooltip, Icon } from '$lib/index.js';
</script>

<div class="flex gap-3">
	<Tooltip text="Сохранить изменения" placement="top">
		<button class="button button_outline"><Icon name="copy" size={16} /></button>
	</Tooltip>
	<Tooltip text="Подсказка снизу" placement="bottom">
		<span class="badge badge_primary badge_md">наведи</span>
	</Tooltip>
</div>`
		}
	],

	'accordion': [
		{
			id: 'faq',
			title: 'Аккордеон',
			code: `<script>
	import { Accordion } from '$lib/index.js';
	let open = $state(null);
	const items = [
		{ id: 'ai', title: 'Как работает планировщик?', body: 'Учитывает бюджет, сезонность и отзывы.' },
		{ id: 'edit', title: 'Можно изменить маршрут?', body: 'Да, в любой момент до оплаты.' },
		{ id: 'pay', title: 'Какие способы оплаты?', body: 'Карты, кошельки, Apple Pay.' }
	];
</script>

<Accordion {items} bind:open allowMultiple />`
		}
	],

	/* ── Аттачи ─────────────────────────────────────────────── */
	'sticky-dock': [
		{
			id: 'dock',
			title: 'Липкая панель',
			description:
				'Прокручивайте страницу: панель прячется при движении вниз и возвращается при движении вверх. Панель становится `position: sticky` сама — из CSS нужен только вид.',
			code: `<script>
	import { stickyDock } from '$lib/index.js';
</script>

<div class="dock-demo">
	<div class="dock-toolbar" {@attach stickyDock({ offset: 0 })}>
		Панель, прикреплённая аттачем
	</div>
	<div class="dock-body">
		{#each Array.from({ length: 12 }) as _, i (i)}
			<p>Строка содержимого {i + 1}</p>
		{/each}
	</div>
</div>

<style>
	.dock-demo {
		position: relative;
		min-height: 320px;
		border: 1px solid var(--color-border);
		border-radius: 12px;
	}
	.dock-toolbar {
		padding: 0.75rem 1rem;
		background: var(--color-primary);
		color: var(--color-on-primary);
		font-weight: 600;
		border-radius: 12px 12px 0 0;
	}
	.dock-body {
		padding: 1rem;
	}
</style>`
		}
	],
	'smart-header': [
		{
			id: 'header',
			title: 'Умный хэдер',
			description: 'Прячется при скролле вниз, появляется при скролле вверх и добавляет `data-solid`.',
			code: `<script>
	import { smartHeader } from '$lib/index.js';
</script>

<div style="height:240px;overflow:auto;border:1px solid var(--color-border);border-radius:12px">
	<header class="site-header-demo" {@attach smartHeader({ topOffset: 0 })}>
		Умный хэдер
	</header>
	<div style="padding:1rem;display:grid;gap:12px">
		{#each Array.from({ length: 20 }) as _, i (i)}
			<p>Блок {i + 1}</p>
		{/each}
	</div>
</div>

<style>
	.site-header-demo {
		position: sticky;
		top: 0;
		z-index: 2;
		padding: 0.75rem 1rem;
		background: var(--color-card);
		border-bottom: 1px solid var(--color-border);
		transform: translateY(var(--smart-header-shift, 0));
		transition: transform 0.2s ease;
	}
</style>`
		}
	],
	'pull-direction': [
		{
			id: 'swipe',
			title: 'Распознавание свайпа',
			description: 'Протяните мышью или пальцем по области — направление печатается в консоль.',
			code: `<script>
	import { pullDirection } from '$lib/index.js';

	let direction = $state('—');
</script>

<div
	class="pull-demo"
	{@attach pullDirection((detail) => (direction = detail.direction), { threshold: 20 })}
>
	<div>Свайп: <strong>{direction}</strong></div>
</div>

<style>
	.pull-demo {
		display: grid;
		place-items: center;
		height: 180px;
		border: 2px dashed var(--color-border);
		border-radius: 12px;
		touch-action: none;
		user-select: none;
	}
</style>`
		}
	],

	/* ── JS-модули ──────────────────────────────────────────── */
	'shuffle': [
		{
			id: 'run',
			title: 'Перемешивание',
			description: 'Код исполняется как обычный модуль: результат печатается в консоль песочницы.',
			mode: 'js',
			code: `import shuffle from 'babrs-ui/js/shuffle';

console.log(shuffle([1, 2, 3, 4, 5]));

// детерминированный результат — подменяем источник случайности
const sequence = [0.1, 0.9, 0.4, 0.7];
let i = 0;
console.log('фиксированный порядок:', shuffle(['a', 'b', 'c', 'd', 'e'], () => sequence[i++ % sequence.length]));

// исходный массив не меняется
const source = ['x', 'y', 'z'];
shuffle(source);
console.log('исходный:', source);`
		},
		{
			id: 'use',
			title: 'В компоненте',
			code: `<script>
	import { shuffle } from '$lib/index.js';

	let deck = $state([1, 2, 3, 4, 5, 6, 7, 8]);
</script>

<div class="flex flex-wrap gap-2 items-center">
	{#each deck as card (card)}
		<span class="badge badge_primary badge_md">{card}</span>
	{/each}
	<button class="button button_primary button_sm" onclick={() => (deck = shuffle(deck))}>Перемешать</button>
</div>`
		}
	],
	'theme': [
		{
			id: 'store',
			title: 'Управление темой',
			code: `<script>
	import { theme } from '$lib/index.js';
	theme.init();
</script>

<div class="flex items-center gap-2">
	<button class="button button_outline button_sm" onclick={() => theme.set('light')}>light</button>
	<button class="button button_outline button_sm" onclick={() => theme.set('dark')}>dark</button>
	<button class="button button_outline button_sm" onclick={() => theme.set('system')}>system</button>
	<button class="button button_primary button_sm" onclick={() => theme.toggle()}>toggle</button>
	<span class="badge badge_neutral badge_md">{theme.mode} → {theme.resolved}</span>
</div>`
		}
	],

	/* ── Стили ──────────────────────────────────────────────── */
	'buttons': [
		{
			id: 'atom',
			title: 'Атом в чистом HTML',
			mode: 'html',
			code: `<div style="display:flex;flex-wrap:wrap;gap:8px">
	<button class="button button_primary">primary</button>
	<button class="button button_secondary">secondary</button>
	<button class="button button_outline">outline</button>
	<button class="button button_ghost">ghost</button>
	<button class="button button_danger">danger</button>
	<button class="button button_success">success</button>
</div>

<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
	<button class="button button_outline button_sm">sm</button>
	<button class="button button_outline button_md">md</button>
	<button class="button button_outline button_lg">lg</button>
	<button class="button button_outline button_xl">xl</button>
	<button class="button button_primary button_loading">loading</button>
</div>`
		}
	],
	badges: [
		{
			id: 'atom',
			title: 'Атом в чистом HTML',
			mode: 'html',
			code: `<span class="badge badge_neutral badge_md">neutral</span>
<span class="badge badge_primary badge_md">primary</span>
<span class="badge badge_success badge_md">success</span>
<span class="badge badge_warning badge_md">warning</span>
<span class="badge badge_danger badge_md">danger</span>
<span class="badge badge_info badge_sm">info</span>`
		}
	],
	fields: [
		{
			id: 'atom',
			title: 'Поле без обёртки',
			mode: 'html',
			code: `<label class="field">
	<span class="field__label field__label_required">Почта</span>
	<span class="field__control">
		<input class="field__input" type="email" placeholder="you@example.com" />
	</span>
	<span class="field__hint">Пришлём подтверждение</span>
</label>

<label class="field">
	<span class="field__label">Комментарий</span>
	<textarea class="field__textarea" rows="3"></textarea>
</label>`
		}
	],
	utilities: [
		{
			id: 'grid',
			title: 'Утилиты раскладки',
			mode: 'html',
			code: `<div class="grid-3">
	<div style="padding:16px;border:1px solid var(--color-border);border-radius:12px;background:var(--color-card)">колонка 1</div>
	<div style="padding:16px;border:1px solid var(--color-border);border-radius:12px;background:var(--color-card)">колонка 2</div>
	<div style="padding:16px;border:1px solid var(--color-border);border-radius:12px;background:var(--color-card)">колонка 3</div>
</div>

<div class="stack" style="margin-top:16px">
	<div class="flex justify-between items-center gap-2">
		<strong>Заголовок</strong>
		<span class="badge badge_primary badge_sm">метка</span>
	</div>
	<hr />
	<p class="text-muted">Стек задаёт вертикальный ритм, flex — выравнивание.</p>
</div>`
		}
	],
	tokens: [
		{
			id: 'colors',
			title: 'Палитра токенов',
			mode: 'html',
			code: `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px">
	<div style="background:var(--color-primary);color:var(--color-on-primary);padding:16px;border-radius:12px">--color-primary</div>
	<div style="background:var(--color-success);color:var(--color-on-success);padding:16px;border-radius:12px">--color-success</div>
	<div style="background:var(--color-warning);color:var(--color-on-warning);padding:16px;border-radius:12px">--color-warning</div>
	<div style="background:var(--color-danger);color:var(--color-on-danger);padding:16px;border-radius:12px">--color-danger</div>
	<div style="background:var(--color-card);border:1px solid var(--color-border);padding:16px;border-radius:12px">--color-card</div>
</div>`
		}
	],
	typography: [
		{
			id: 'scale',
			title: 'Типографическая шкала',
			description: 'Размеры и ритм заданы в базовом слое: разметку достаточно написать, стили уже есть.',
			mode: 'html',
			code: `<p class="eyebrow">Базовый слой</p>
<h1>Заголовок первого уровня</h1>
<h2>Заголовок второго уровня</h2>
<h3>Заголовок третьего уровня</h3>
<p class="lead">Лид — вводный абзац, который идёт сразу после заголовка и задаёт тон разделу.</p>
<p>Обычный абзац. Внутри можно выделить <strong>важное</strong>, поставить <a href="#">ссылку</a> и вставить <code>code</code>. Интерлиньяж и отбивки берутся из токенов, а не задаются на месте.</p>
<p class="text-muted">Приглушённый текст для пояснений и подписей.</p>`
		}
	],
	'dark-theme': [
		{
			id: 'both',
			title: 'Обе темы рядом',
			description: 'Тема — это набор токенов на [data-theme]. Компоненты о теме ничего не знают: они читают переменные.',
			mode: 'html',
			code: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
	<div data-theme="light" style="background:var(--color-bg);color:var(--color-text);border:1px solid var(--color-border);border-radius:12px;padding:16px">
		<p class="eyebrow" style="color:var(--color-text-muted)">data-theme="light"</p>
		<p style="margin:0 0 8px">--color-bg, --color-text</p>
		<button class="button button_primary button_sm">primary</button>
	</div>
	<div data-theme="dark" style="background:var(--color-bg);color:var(--color-text);border:1px solid var(--color-border);border-radius:12px;padding:16px">
		<p class="eyebrow" style="color:var(--color-text-muted)">data-theme="dark"</p>
		<p style="margin:0 0 8px">те же переменные</p>
		<button class="button button_primary button_sm">primary</button>
	</div>
</div>`
		}
	],
	'app-layout': [
		{
			id: 'section',
			title: 'Секция страницы',
			description: 'Общий каркас: фон документа, ширина контента и вертикальный ритм секций.',
			mode: 'html',
			code: `<section class="section">
	<h2 class="section__title">Название секции</h2>
	<p class="section__lead">Подзаголовок секции — одна-две строки, которые объясняют, что внутри.</p>
	<p>Дальше идёт произвольный контент: сетки, карточки, таблицы. Отступы между секциями заданы каркасом, поэтому о них не думают внутри страницы.</p>
</section>
<section class="section">
	<h2 class="section__title">Следующая секция</h2>
	<p>Ритм сохраняется без ручных margin.</p>
</section>`
		}
	],
	layers: [
		{
			id: 'cascade',
			title: 'Порядок слоёв',
			description: 'Один входной файл собирает @layer в фиксированном порядке — побеждает тот, кто объявлен позже.',
			mode: 'html',
			code: `<div style="display:flex;flex-direction:column;gap:8px;max-width:440px">
	<div><span class="badge badge_neutral badge_md">1. reset</span> <span class="text-muted">обнуляет поведение браузера</span></div>
	<div><span class="badge badge_neutral badge_md">2. tokens</span> <span class="text-muted">объявляет переменные</span></div>
	<div><span class="badge badge_neutral badge_md">3. base</span> <span class="text-muted">типографика и элементы</span></div>
	<div><span class="badge badge_primary badge_md">4. components</span> <span class="text-muted">классы атомов</span></div>
	<div><span class="badge badge_info badge_md">5. utilities</span> <span class="text-muted">точечные переопределения — всегда сверху</span></div>
</div>`
		}
	],
	normalizer: [
		{
			id: 'native',
			title: 'Нативные элементы',
			description: 'Сброс выравнивает поведение браузеров: нативные теги выглядят одинаково и не требуют классов.',
			mode: 'html',
			code: `<h3>Список</h3>
<ul>
	<li>первый пункт</li>
	<li>второй пункт</li>
</ul>
<blockquote>Цитата: отступ и линия слева приходят из базового слоя.</blockquote>
<p>Инлайновый <code>code</code>, <kbd>Ctrl</kbd> + <kbd>Enter</kbd> и <a href="#">ссылка</a>.</p>
<hr />
<label class="field">
	<span class="field__label">Поле формы</span>
	<span class="field__control"><input class="field__input" placeholder="нативный input" /></span>
</label>`
		}
	]
};
