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
			description:
				'Реплики собираются обычной разметкой: `.chat-message`, `.chat-message_ai` и `.chat-message_user` — атомы из CSS-слоя, отдельного компонента на пузырь больше нет.',
			code: `<script>
	import { Chat, Icon } from '$lib/index.js';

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
			<span class="chat-message__avatar" aria-hidden="true">
				{#if message.role === 'ai'}
					<Icon name="sparkles" size={16} />
				{:else}
					Вы
				{/if}
			</span>
			<div class="chat-message__bubble">{message.text}</div>
		</div>
	{/each}
</Chat>`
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
			description:
				'`gallery.open(items, index)` открывает лайтбокс в любом месте приложения: сам компонент смонтирован один раз в корневом лейауте.',
			code: `<script>
	import { gallery } from '$lib/index.js';

	const photos = [
		{ src: 'https://picsum.photos/id/1015/1200/800', alt: 'Река в горах' },
		{ src: 'https://picsum.photos/id/1016/1200/800', alt: 'Каньон' },
		{ src: 'https://picsum.photos/id/1018/1200/800', alt: 'Долина' }
	];
</script>

<div class="flex flex-wrap gap-2">
	{#each photos as photo, index (photo.src)}
		<button class="button button_outline" type="button" onclick={() => gallery.open(photos, index)}>
			Фото {index + 1}
		</button>
	{/each}
</div>

<p class="hint">Стрелки листают, Esc закрывает.</p>`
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

	'icons': [
		{
			id: 'sizes',
			title: 'Размеры и цвет',
			description:
				'Иконка — это `<svg class="icon">` со `stroke="currentColor"`. По умолчанию 24px (`--icon-md`), модификаторы `icon_sm` (16px) и `icon_lg` (32px) работают в любой разметке, без Svelte и без пропсов.',
			mode: 'html',
			code: `<div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center">
	<svg class="icon icon_sm" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
	<svg class="icon" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
	<svg class="icon icon_lg" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg>
</div>

<div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;margin-top:16px">
	<svg class="icon icon_muted" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
	<svg class="icon icon_primary" viewBox="0 0 24 24"><path d="M12 20s-7-4.6-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.4-7 9-7 9Z" /></svg>
</div>`
		}
	],

	'input': [
		{
			id: 'field',
			title: 'Поле и лейбл родителя',
			description:
				'Компонент не рисует лейбл: оберните контрол в `<label class="field">`. Так же оформляется и нативный `<input>`.',
			code: `<script>
	import { Input } from '$lib/index.js';

	let email = $state('');
</script>

<label class="field">
	<span class="field__label">Почта</span>
	<Input type="email" placeholder="you@example.com" bind:value={email} hint="Пришлём подтверждение" />
</label>

<label class="field">
	<span class="field__label">Телефон</span>
	<input class="input" placeholder="+7 900 000-00-00" />
	<p class="hint">Тот же вид без компонента</p>
</label>

<p class="hint">Введено: {email || '—'}</p>`
		},
		{
			id: 'states',
			title: 'Ошибка и успех',
			description:
				'`error` включает `input_error` и `hint_error`, `success` — `input_success` и `hint_success`. Нативные классы работают точно так же.',
			code: `<div class="stack">
	<label class="field">
		<span class="field__label">Почта</span>
		<input class="input input_error" value="почта-без-собаки" />
		<p class="hint hint_error">Неверный формат адреса</p>
	</label>

	<label class="field">
		<span class="field__label">Город</span>
		<input class="input input_success" value="Казань" />
		<p class="hint hint_success">Доставка доступна</p>
	</label>

	<label class="field">
		<span class="field__label">Недоступное</span>
		<input class="input" value="—" disabled />
		<p class="hint">Поле выключено</p>
	</label>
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

	'select': [
		{
			id: 'basic',
			title: 'Выпадающий список',
			description:
				'Стрелка нарисована фоном `.select`: обёртки и иконки нет, вид не зависит от браузера.',
			code: `<script>
	import { Select } from '$lib/index.js';

	let city = $state('');
</script>

<label class="field">
	<span class="field__label">Город</span>
	<Select
		placeholder="Выберите город"
		bind:value={city}
		options={[
			{ value: 'msk', label: 'Москва' },
			{ value: 'spb', label: 'Санкт-Петербург' },
			{ value: 'kzn', label: 'Казань' }
		]}
		hint="Влияет на стоимость доставки"
	/>
</label>

<label class="field">
	<span class="field__label">Нативный селект</span>
	<select class="select">
		<option>Один</option>
		<option>Два</option>
	</select>
</label>

<p class="hint">Код: {city || '—'}</p>`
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

	'switch': [
		{
			id: 'states',
			title: 'Состояния переключателя',
			description:
				'Нативного `<input type="switch">` нет: компонент связывает чекбокс с `role="switch"` и трек-атомом `.switch`, а состояние отдаёт через `bind:checked`.',
			code: `<script>
	import { Switch } from '$lib/index.js';

	let notifications = $state(true);
	let digest = $state(false);
</script>

<div class="stack">
	<Switch label="Уведомления" description="Письма о новых заказах" bind:checked={notifications} />
	<Switch label="Дайджест раз в неделю" bind:checked={digest} />
	<Switch label="Отключено" disabled checked />
	<Switch label="Без подписи" ariaLabel="Тёмная тема" />
</div>

<p class="hint">Уведомления: {notifications ? 'вкл' : 'выкл'}</p>`
		},
		{
			id: 'atom',
			title: 'Без JS: атом на чистой разметке',
			mode: 'html',
			description:
				'Если состояние не нужно в коде, компонент не требуется: вид задаёт атом `.switch` из fields.css.',
			code: `<div class="stack">
	<label class="switch">
		<input type="checkbox" role="switch" checked />
		<span class="switch__track"></span>
		<span>Уведомления</span>
	</label>

	<label class="switch">
		<input type="checkbox" role="switch" />
		<span class="switch__track"></span>
		<span>Дайджест</span>
	</label>
</div>`
		}
	],

	'textarea': [
		{
			id: 'basic',
			title: 'Многострочное поле',
			description: 'Лейбл снаружи, подсказка и счётчик — на родителе.',
			code: `<script>
	import { Textarea } from '$lib/index.js';

	let message = $state('');
</script>

<label class="field">
	<span class="field__label">Комментарий</span>
	<Textarea
		placeholder="Что учесть при планировании?"
		rows={4}
		maxlength={280}
		bind:value={message}
	/>
	<p class="hint">{message.length} / 280</p>
</label>`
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
	'pull-direction': [
		{
			id: 'swipe',
			title: 'Распознавание свайпа',
			description:
				'Один объект настроек, как у остальных аттачей: обработчик приходит полем `onswipe`. Протяните мышью или пальцем по области.',
			code: `<script>
	import { pullDirection } from '$lib/index.js';

	let direction = $state('—');

	const swipe = pullDirection({
		onswipe: (detail) => (direction = detail.direction),
		threshold: 20
	});
</script>

<div class="pull-demo" {@attach swipe}>
	<div>Свайп: <strong>{direction}</strong></div>
</div>

<style>
	.pull-demo {
		display: grid;
		place-items: center;
		height: 180px;
		border: 2px dashed var(--color-border);
		border-radius: 12px;
		user-select: none;
	}
</style>`
		}
	],

	'outside-click': [
		{
			id: 'panel',
			title: 'Закрытие по клику мимо',
			description:
				'Аттач вешает один слушатель на документ и снимает его вместе с узлом. Клик по собственному триггеру не считается «мимо» — для этого есть `ignore`.',
			code: `<script>
	import { outsideClick } from '$lib/index.js';

	let open = $state(false);
	let hits = $state(0);

	const dismiss = outsideClick({
		onoutside: () => {
			if (!open) return;
			open = false;
			hits += 1;
		},
		ignore: '.oc-trigger'
	});
</script>

<div class="oc-demo">
	<button class="button button_outline oc-trigger" onclick={() => (open = !open)}>
		{open ? 'Скрыть панель' : 'Открыть панель'}
	</button>

	{#if open}
		<div class="oc-panel" {@attach dismiss}>
			Панель закроется, если нажать в любом месте вне её.
		</div>
	{/if}

	<p class="hint hint_success">Закрытий по клику мимо: {hits}</p>
</div>

<style>
	.oc-demo {
		display: grid;
		gap: 0.75rem;
		justify-items: start;
		padding: 1rem;
		border: 2px dashed var(--color-border);
		border-radius: 12px;
	}
	.oc-panel {
		padding: 0.75rem 1rem;
		background: var(--color-bg-alt);
		border: 1px solid var(--color-border);
		border-radius: 10px;
	}
</style>`
		}
	],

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
		},
		{
			id: 'icons',
			title: 'Кнопки с иконками',
			description:
				'Иконка внутри кнопки с текстом — обычный ребёнок разметки: `.button` выравнивает её по центру и задаёт зазор. Размер по умолчанию 24px (`--icon-md`), в `.button_sm` — 16px. Кнопка-иконка — `.button_icon`: квадрат по шкале контролов (sm 28px, по умолчанию 36px, lg 40px, xl 48px), без видимого текста, поэтому `aria-label` обязателен.',
			code: `<script>
	import { Icon } from '$lib/index.js';
</script>

<div class="flex flex-wrap items-center gap-2">
	<button class="button button_primary">
		<Icon name="plus" />
		Создать
	</button>
	<button class="button button_outline">
		<Icon name="download" />
		Скачать
	</button>
	<button class="button button_outline">
		Далее
		<Icon name="chevron-right" />
	</button>
	<button class="button button_outline button_sm">
		<Icon name="copy" />
		Копировать
	</button>
</div>

<div class="flex flex-wrap items-center gap-2">
	<button class="button button_ghost button_icon button_sm" aria-label="Настройки"><Icon name="settings" /></button>
	<button class="button button_outline button_icon" aria-label="Поиск"><Icon name="search" /></button>
	<button class="button button_primary button_icon button_lg" aria-label="Добавить"><Icon name="plus" /></button>
	<button class="button button_danger button_icon button_xl" aria-label="Удалить"><Icon name="trash" /></button>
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
			title: 'Поле: подпись, контрол, подсказка',
			mode: 'html',
			code: `<label class="field">
	<span class="field__label field__label_required">Почта</span>
	<input class="input" type="email" placeholder="you@example.com" />
	<span class="hint">Пришлём подтверждение</span>
</label>

<label class="field">
	<span class="field__label">Комментарий</span>
	<textarea class="textarea" rows="3"></textarea>
</label>

<label class="field">
	<span class="field__label">Город</span>
	<select class="select">
		<option>Москва</option>
		<option>Казань</option>
	</select>
</label>`
		},
		{
			id: 'states',
			title: 'Ошибка и успех',
			mode: 'html',
			code: `<label class="field">
	<span class="field__label">Телефон</span>
	<input class="input input_error" value="+7 900" />
	<span class="hint hint_error">Не хватает цифр</span>
</label>

<label class="field">
	<span class="field__label">Город</span>
	<input class="input input_success" value="Казань" />
	<span class="hint hint_success">Доставка доступна</span>
</label>

<label class="field">
	<span class="field__label">Недоступное</span>
	<input class="input" value="—" disabled />
	<span class="hint">Поле выключено</span>
</label>`
		},
		{
			id: 'checks',
			title: 'Флажок, радио, переключатель',
			mode: 'html',
			code: `<div class="stack">
	<label class="check">
		<input type="checkbox" checked />
		<span>Получать уведомления</span>
	</label>

	<label class="check">
		<input type="checkbox" disabled />
		<span>Недоступный пункт</span>
	</label>

	<div class="stack">
		<label class="check"><input type="radio" name="trip" checked /> Один человек</label>
		<label class="check"><input type="radio" name="trip" /> Компания</label>
	</div>

	<label class="switch">
		<input type="checkbox" role="switch" checked />
		<span class="switch__track"></span>
		<span>Тёмная тема</span>
	</label>
</div>`
		}
	],

	chat: [
		{
			id: 'bubbles',
			title: 'Реплики диалога',
			mode: 'html',
			code: `<div class="chat-panel">
	<div class="chat-panel__body">
		<div class="chat-thread">
			<div class="chat-message chat-message_ai">
				<span class="chat-message__avatar" aria-hidden="true">AI</span>
				<div class="chat-message__bubble">Подобрал три варианта на май.</div>
			</div>

			<div class="chat-message chat-message_user">
				<span class="chat-message__avatar" aria-hidden="true">Вы</span>
				<div class="chat-message__bubble">Покажи самый дешёвый</div>
			</div>

			<div class="chat-message chat-message_ai">
				<span class="chat-message__avatar" aria-hidden="true">AI</span>
				<div class="chat-message__bubble">Вот он — 82 000 ₽, вылет 12 мая.</div>
			</div>
		</div>
	</div>

	<div class="chat-panel__footer chat-composer">
		<textarea class="chat-composer__input" rows="1" placeholder="Напишите сообщение…"></textarea>
		<button class="chat-composer__send" type="button">Отправить</button>
	</div>
</div>`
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
