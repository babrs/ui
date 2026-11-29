<script>
	import { base } from '$app/paths';
	import {
		Accordion,
		Alert,
		Badge,
		ButtonGroup,
		Card,
		Chat,
		Dropdown,
		Icon,
		Input,
		Modal,
		ProductCard,
		ProfileCard,
		Select,
		Stepper,
		Tabs,
		Textarea,
		Tooltip,
		confirmDialog,
		gallery,
		toast
	} from '$lib/index.js';

	const trips = [
		{ id: 'maldives', eyebrow: 'Пляжный отдых', title: '7 дней на Мальдивах', description: 'Бунгало над водой, снорклинг и закаты', price: '₽ 118 000', oldPrice: '₽ 149 000', image: `${base}/demo/01.svg`, badge: 'Хит' },
		{ id: 'alps', eyebrow: 'Горный туризм', title: '5 дней в Альпах', description: 'Маршруты по хребтам с гидом', price: '₽ 82 000', image: `${base}/demo/02.svg` },
		{ id: 'japan', eyebrow: 'Экскурсионный тур', title: '10 дней по Японии', description: 'Токио, Киото, Осака весной', price: '₽ 196 000', image: `${base}/demo/03.svg` },
		{ id: 'safari', eyebrow: 'Сафари', title: '6 дней в Кении', description: 'Национальные парки и ночные выезды', price: '₽ 173 000', image: `${base}/demo/04.svg` }
	];

	const people = [
		{ id: 'anna', name: 'Анна Петрова', role: 'Путешественник', stats: [{ value: '127', label: 'поездок' }, { value: '48', label: 'стран' }] },
		{ id: 'mikhail', name: 'Михаил Козлов', role: 'Фотограф', stats: [{ value: '89', label: 'поездок' }, { value: '32', label: 'страны' }] },
		{ id: 'elena', name: 'Елена Смирнова', role: 'Блогер', stats: [{ value: '203', label: 'поездки' }, { value: '56', label: 'стран' }] }
	];

	const accordionItems = [
		{ id: 'ai', title: 'Как работает AI-планировщик?', body: 'Анализирует предпочтения, бюджет и время поездки, учитывает сезонность и отзывы.' },
		{ id: 'edit', title: 'Можно ли изменить маршрут?', body: 'Да: добавляйте и удаляйте места, меняйте порядок и время пребывания.' },
		{ id: 'pay', title: 'Какие способы оплаты принимаются?', body: 'Карты Visa, MasterCard, МИР, электронные кошельки и оплата через Apple Pay.' },
		{ id: 'app', title: 'Есть ли мобильное приложение?', body: 'Приложения доступны для iOS и Android.' }
	];

	const tabItems = [
		{ id: 'overview', label: 'Обзор' },
		{ id: 'route', label: 'Маршрут' },
		{ id: 'budget', label: 'Бюджет' },
		{ id: 'photos', label: 'Фото' }
	];

	const palette = [
		{ name: 'primary', token: '--color-primary' },
		{ name: 'primary-light', token: '--color-primary-light' },
		{ name: 'success', token: '--color-success' },
		{ name: 'warning', token: '--color-warning' },
		{ name: 'info', token: '--color-info' },
		{ name: 'danger', token: '--color-danger' },
		{ name: 'bg', token: '--color-bg' },
		{ name: 'bg-alt', token: '--color-bg-alt' },
		{ name: 'border', token: '--color-border' },
		{ name: 'text', token: '--color-text' }
	];

	let formOpen = $state(false);
	let infoOpen = $state(false);

	let name = $state('');
	let email = $state('почта-без-собаки');
	let phone = $state('+7 914 000-00-00');
	let direction = $state('');
	let notes = $state('');
	let agreed = $state(true);
	let notifications = $state(true);
	let personType = $state('personal');
	let guests = $state(6);
	let chatTyping = $state(false);

	/** @param {string} text */
	function sendChatMessage(text) {
		toast.info('Сообщение отправлено', text, { duration: 2500 });
		chatTyping = true;
		setTimeout(() => (chatTyping = false), 1600);
	}
	let activeTab = $state('overview');
	let openAccordion = $state('ai');

	const galleryItems = trips.map((trip) => ({ src: trip.image, alt: trip.title }));

	/** Императивный диалог подтверждения: окно открывается одной строкой из любого места. */
	async function askDelete() {
		const { ok } = await confirmDialog({
			title: 'Удалить маршрут?',
			message: 'Маршрут исчезнет из подборки вместе с заметками. Действие необратимо.',
			confirmText: 'Удалить',
			cancelText: 'Отмена',
			danger: true
		});
		if (ok) toast.success('Маршрут удалён', 'Подборка обновлена');
	}

	/** @param {number} index */
	function openGallery(index) {
		gallery.open(galleryItems, index);
	}

	function showToast(type) {
		const copy = {
			success: ['Бронирование подтверждено', 'Письмо с деталями отправлено'],
			error: ['Не удалось сохранить', 'Проверьте соединение и повторите'],
			warning: ['Бюджет близок к лимиту', 'Осталось 8% от запланированного'],
			info: ['Маршрут оптимизирован', 'Найдено более удобное время выезда']
		};
		const [title, message] = copy[type];
		toast.show({ type, title, message });
	}
</script>

<svelte:head>
	<meta name="robots" content="index, follow" />
</svelte:head>

<section class="hero">
	<div class="container hero__inner">
		<span class="eyebrow">Babrs UI · версия 0.6</span>
		<h1 class="hero__title">Кит интерфейса, на котором говорят проекты Babrs</h1>
		<p class="lead hero__lead">
			Атомарные компоненты Svelte 5 на общей палитре: тёплый песочный фон, терракотовый акцент,
			DM Sans в тексте и Unbounded в заголовках.
		</p>
		<div class="hero__actions">
			<a class="button button_primary button_lg" href="#buttons">Смотреть компоненты</a>
			<a class="button button_outline button_lg" href="#typography">Типографика</a>
		</div>
	</div>
</section>

<div class="container">
	<!-- Алерты -->
	<section class="section" id="alerts" aria-labelledby="alerts-title">
		<h2 id="alerts-title">Алерты и уведомления</h2>
		<p class="section__lead">Четыре статуса, один ритм. Иконка, заголовок и текст собираются из пропсов.</p>

		<div class="stack">
			<Alert type="info" title="Информация" text="Ваш маршрут был автоматически оптимизирован для лучшего времени поездки." />
			<Alert type="success" title="Успешно" text="Бронирование подтверждено. Проверьте email для получения деталей." />
			<Alert type="warning" title="Внимание" text="До окончания бесплатного изменения брони осталось два дня." />
			<Alert type="error" title="Ошибка" text="Платёж не прошёл. Проверьте данные карты и попробуйте снова." />
		</div>

		<h3 class="demo-title">Тост-уведомления</h3>
		<div class="demo-row">
			<button class="button button_success button_sm" onclick={() => showToast('success')}>Тост успеха</button>
			<button class="button button_danger button_sm" onclick={() => showToast('error')}>Тост ошибки</button>
			<button class="button button_outline button_sm" onclick={() => showToast('warning')}>Тост предупреждения</button>
			<button class="button button_ghost button_sm" onclick={() => showToast('info')}>Тост информации</button>
		</div>
	</section>

	<hr class="divider" />

	<!-- Типографика -->
	<section class="section" id="typography" aria-labelledby="typography-title">
		<h2 id="typography-title">Типографика</h2>
		<p class="section__lead">
			Unbounded для заголовков и DM Sans для текста. Ссылки выделены акцентным цветом и подчёркиванием.
		</p>

		<div class="grid grid-2">
			<Card>
				<span class="demo-caption">Заголовки</span>
				<h1 class="demo-h1">Исследуй мир</h1>
				<h2 class="demo-h2">Умное планирование</h2>
				<h3>AI планировщик</h3>
				<h4>Тип путешествия</h4>
			</Card>

			<Card>
				<span class="demo-caption">Текст и ссылки</span>
				<p class="lead">
					Спланируйте <a href="#typography">идеальное путешествие</a> с AI-рекомендациями, адаптированными
					под ваши предпочтения.
				</p>
				<p>
					Открывайте <a href="#typography">удивительные места</a>, создавайте детальные маршруты и следите
					за бюджетом в одном месте.
				</p>
				<p class="muted">
					Присоединяйтесь к более чем <strong>50 000 путешественников</strong>, которые доверяют Babrs.
				</p>
			</Card>
		</div>

		<h3 class="demo-title">Палитра</h3>
		<div class="palette">
			{#each palette as swatch (swatch.token)}
				<div class="palette__item">
					<span class="palette__chip" style:background={`var(${swatch.token})`}></span>
					<span class="palette__name">{swatch.name}</span>
					<code>{swatch.token}</code>
				</div>
			{/each}
		</div>
	</section>

	<hr class="divider" />

	<!-- Кнопки -->
	<section class="section" id="buttons" aria-labelledby="buttons-title">
		<h2 id="buttons-title">Кнопки</h2>
		<p class="section__lead">Шесть вариантов, четыре размера, состояния загрузки и отключения, группы и модальные окна.</p>

		<h3 class="demo-title">Варианты</h3>
		<div class="demo-row">
			<button class="button button_primary">Primary</button>
			<button class="button button_secondary">Secondary</button>
			<button class="button button_outline">Outline</button>
			<button class="button button_ghost">Ghost</button>
			<button class="button button_danger">Danger</button>
			<button class="button button_success">Success</button>
		</div>

		<h3 class="demo-title">Размеры</h3>
		<div class="demo-row demo-row_end">
			<button class="button button_primary button_sm">Small</button>
			<button class="button button_primary">Medium</button>
			<button class="button button_primary button_lg">Large</button>
			<button class="button button_primary button_xl">Extra Large</button>
		</div>

		<h3 class="demo-title">С иконками</h3>
		<div class="demo-row">
			<button class="button button_primary"><Icon name="plus" size={18} />Создать</button>
			<button class="button button_outline"><Icon name="download" size={18} />Скачать</button>
			<button class="button button_ghost button_icon" aria-label="Удалить"><Icon name="trash" size={18} /></button>
			<button class="button button_outline button_icon" aria-label="Настроить"><Icon name="settings" size={18} /></button>
		</div>

		<h3 class="demo-title">Состояния</h3>
		<div class="demo-row">
			<button class="button button_primary" disabled>Отключена</button>
			<button class="button button_primary button_loading">Загрузка</button>
			<button class="button button_outline button_loading">Сохраняем</button>
		</div>

		<h3 class="demo-title">Группы кнопок</h3>
		<div class="demo-stack">
			<ButtonGroup label="Период" variant="outline">
				<button class="button button_primary button_sm">День</button>
				<button class="button button_primary button_sm">Неделя</button>
				<button class="button button_primary button_sm">Месяц</button>
			</ButtonGroup>

			<ButtonGroup label="Выгрузка">
				<button class="button button_primary button_sm">PDF</button>
				<button class="button button_primary button_sm">Excel</button>
				<button class="button button_primary button_sm">CSV</button>
			</ButtonGroup>

			<ButtonGroup label="Разрешение">
				<button class="button button_ghost button_sm">День</button>
				<button class="button button_primary button_sm">Неделя</button>
				<button class="button button_ghost button_sm">Месяц</button>
			</ButtonGroup>

			<ButtonGroup label="Период на всю ширину" variant="outline" grow>
				<button class="button button_primary button_sm">День</button>
				<button class="button button_primary button_sm">Неделя</button>
				<button class="button button_primary button_sm">Месяц</button>
			</ButtonGroup>
		</div>

		<h3 class="demo-title">Модальные окна</h3>
		<div class="demo-row">
			<button class="button button_danger" onclick={askDelete}>Подтверждение</button>
			<button class="button button_primary" onclick={() => (formOpen = true)}>Форма создания</button>
			<button class="button button_outline" onclick={() => (infoOpen = true)}>Информационное</button>
		</div>
	</section>

	<hr class="divider" />

	<!-- Формы -->
	<section class="section" id="forms" aria-labelledby="forms-title">
		<h2 id="forms-title">Формы</h2>
		<p class="section__lead">Поля с подсказками и состояниями валидации, селекты, флажки, переключатели и радио.</p>

		<div class="grid grid-2">
			<div class="stack">
				<label class="field">
					<span class="field__label">Обычное поле</span>
					<Input placeholder="Название путешествия" bind:value={name} />
				</label>
				<label class="field">
					<span class="field__label field__label_required">С ошибкой</span>
					<Input error="Это поле обязательно для заполнения" bind:value={email} />
				</label>
				<label class="field">
					<span class="field__label">Успешная валидация</span>
					<Input success="Email подтверждён" bind:value={phone} disabled />
				</label>
				<label class="field">
					<span class="field__label">Тип путешествия</span>
					<Select
						placeholder="Выберите тип"
						bind:value={direction}
						options={[
							{ value: 'beach', label: 'Пляжный отдых' },
							{ value: 'mountains', label: 'Горный туризм' },
							{ value: 'excursion', label: 'Экскурсии' }
						]}
					/>
				</label>
				<label class="field">
					<span class="field__label">Заметки</span>
					<Textarea placeholder="Что важно учесть в поездке" bind:value={notes} />
				</label>
			</div>

			<div class="stack">
				<label class="check">
					<input type="checkbox" bind:checked={agreed} />
					<span>Получать уведомления</span>
				</label>
				<label class="check">
					<input type="checkbox" disabled />
					<span>Отключённый чекбокс</span>
				</label>
				<label class="switch">
					<input type="checkbox" role="switch" bind:checked={notifications} />
					<span class="switch__track"></span>
					<span>Тёмная тема</span>
				</label>
				<fieldset class="radio-demo">
					<legend class="field__label">Тип путешествия</legend>
					<label class="check">
						<input type="radio" name="person" value="personal" bind:group={personType} />
						<span>Один человек</span>
					</label>
					<label class="check">
						<input type="radio" name="person" value="company" bind:group={personType} />
						<span>Компания</span>
					</label>
				</fieldset>
				<div class="stepper-demo">
					<span class="field__label">Гостей</span>
					<div class="stepper-demo__row">
						<Stepper label="Количество гостей" bind:value={guests} min={2} max={12} width={220} />
						<Stepper label="Гости (авто-ширина)" bind:value={guests} min={2} max={12} width="fit-content" />
					</div>
					<small class="field__hint">Ширина задаётся пропом width — числом в пикселях или любым CSS-значением. Значение можно ввести вручную.</small>
				</div>
			</div>
		</div>
	</section>

	<hr class="divider" />

	<!-- Табы и аккордеон -->
	<section class="section" id="tabs" aria-labelledby="tabs-title">
		<h2 id="tabs-title">Табы и аккордеон</h2>
		<p class="section__lead">Табы переключаются клавишами и связаны с панелью через ARIA. Аккордеон собран на нативных details.</p>

		<Tabs items={tabItems} bind:active={activeTab}>
			{#snippet panel(id)}
				{#if id === 'overview'}
					Общая информация о поездке: ключевые детали и статистика.
				{:else if id === 'route'}
					Детальный маршрут с временем, местами и активностями.
				{:else if id === 'budget'}
					Расходы в реальном времени, лимиты и уведомления при приближении к порогу.
				{:else}
					Галерея фотографий: загружайте, организуйте и делитесь снимками.
				{/if}
			{/snippet}
		</Tabs>

		<h3 class="demo-title">Аккордеон</h3>
		<Accordion items={accordionItems} bind:open={openAccordion} />
	</section>

	<hr class="divider" />

	<!-- Карточки -->
	<section class="section" id="cards" aria-labelledby="cards-title">
		<h2 id="cards-title">Карточки</h2>
		<p class="section__lead">Карточки товаров и профилей держат общий радиус и границу.</p>

		<div class="grid grid-4">
			{#each trips as trip (trip.id)}
				<ProductCard
					image={trip.image}
					imageAlt={trip.title}
					eyebrow={trip.eyebrow}
					title={trip.title}
					description={trip.description}
					price={trip.price}
					oldPrice={trip.oldPrice}
					badge={trip.badge}
					href="#cards"
				/>
			{/each}
		</div>

		<h3 class="demo-title">Карточки профилей</h3>
		<div class="grid grid-3">
			{#each people as person (person.id)}
				<ProfileCard name={person.name} role={person.role} stats={person.stats}>
					{#snippet action()}
						<button class="button button_outline button_sm button_block">Подписаться</button>
					{/snippet}
				</ProfileCard>
			{/each}
		</div>

		<h3 class="demo-title">Галерея</h3>
		<p class="muted">Кликните на изображение — откроется лайтбокс на нативном <code>&lt;dialog&gt;</code>.</p>
		<div class="gallery">
			{#each trips as trip, index (trip.id)}
				<button class="gallery__item" onclick={() => openGallery(index)}>
					<img src={trip.image} alt={trip.title} loading="lazy" />
				</button>
			{/each}
		</div>
	</section>

	<hr class="divider" />

	<!-- Интерактив -->
	<section class="section" id="interactive" aria-labelledby="interactive-title">
		<h2 id="interactive-title">Интерактив</h2>
		<p class="section__lead">Меню на нативном Popover API, подсказки и чат-ассистент.</p>

		<div class="demo-row">
			<Dropdown
				align="start"
				label="Действия"
				items={[
					{ id: 'create', label: 'Создать', icon: 'plus' },
					{ id: 'edit', label: 'Редактировать', icon: 'edit' },
					{ id: 'copy', label: 'Дублировать', icon: 'copy' },
					{ id: 'div', divider: true },
					{ id: 'delete', label: 'Удалить', icon: 'trash', danger: true }
				]}
			>
				{#snippet trigger()}
					Действия
					<Icon name="chevron-down" size={16} />
				{/snippet}
			</Dropdown>

			<Dropdown
				label="Сортировка"
				items={[
					{ id: 'date', label: 'По дате', icon: 'calendar' },
					{ id: 'name', label: 'По названию', icon: 'sort' },
					{ id: 'price', label: 'По цене', icon: 'wallet' },
					{ id: 'rate', label: 'По рейтингу', icon: 'star' }
				]}
			>
				{#snippet trigger()}
					Сортировка
					<Icon name="sort" size={16} />
				{/snippet}
			</Dropdown>

			<Tooltip text="Это всплывающая подсказка">
				<button class="button button_ghost">С подсказкой</button>
			</Tooltip>
		</div>

		<h3 class="demo-title">AI Чат-ассистент</h3>
		<Chat
			title="Babrs AI"
			status="Онлайн"
			height={320}
			typing={chatTyping}
			quickActions={['Сколько стоит?', 'Лучшее время', 'Виза']}
			onsend={sendChatMessage}
			onquick={(text) => toast.info('Быстрый вопрос', text, { duration: 2500 })}
		>
			<div class="chat-message chat-message_ai">
				<span class="chat-message__avatar" aria-hidden="true"><Icon name="sparkles" size={16} /></span>
				<div class="chat-message__bubble">Привет! Я ассистент Babrs. Куда вы хотите отправиться?</div>
			</div>
			<div class="chat-message chat-message_user">
				<span class="chat-message__avatar" aria-hidden="true">Вы</span>
				<div class="chat-message__bubble">Хочу посетить Байкал зимой. Сколько стоит?</div>
			</div>
			<div class="chat-message chat-message_ai">
				<span class="chat-message__avatar" aria-hidden="true"><Icon name="sparkles" size={16} /></span>
				<div class="chat-message__bubble">
					Зимний тур на Байкал — от 62 000 ₽ на человека. В стоимость входят проживание, трансфер и ледовые экскурсии.
				</div>
			</div>
		</Chat>
	</section>
</div>

<Modal bind:open={formOpen} title="Новое путешествие" description="Заполните основные параметры поездки." size="lg">
	<div class="modal-form">
		<label class="field">
			<span class="field__label">Название</span>
			<Input placeholder="Например, Байкал в феврале" />
		</label>
		<label class="field">
			<span class="field__label">Направление</span>
			<Input placeholder="Иркутск → Ольхон" />
		</label>
		<label class="field">
			<span class="field__label">Тип путешествия</span>
			<Select
				placeholder="Выберите тип"
				options={[
				{ value: 'beach', label: 'Пляжный отдых' },
				{ value: 'mountains', label: 'Горный туризм' },
				{ value: 'excursion', label: 'Экскурсионный тур' },
					{ value: 'safari', label: 'Сафари' }
				]}
			/>
		</label>
		<label class="field">
			<span class="field__label">Заметки</span>
			<Textarea rows={3} placeholder="Пожелания и ограничения" />
		</label>
	</div>

	{#snippet footer()}
		<button class="button button_ghost" onclick={() => (formOpen = false)}>Отмена</button>
		<button class="button button_primary" onclick={() => { formOpen = false; toast.success('Путешествие создано', 'Черновик сохранён'); }}>Создать</button>
	{/snippet}
</Modal>

<Modal bind:open={infoOpen} title="О Babrs UI" size="sm">
	<p>
		Единый кит интерфейса организации: токены, типографика и компоненты, из которых собираются
		сайты и игры.
	</p>
	<p class="muted">Версия 0.6.0 · Svelte 5 · открытый код</p>

	{#snippet footer()}
		<button class="button button_ghost" onclick={() => (infoOpen = false)}>Закрыть</button>
	{/snippet}
</Modal>

<style>
	.hero {
		padding-block: clamp(3rem, 8vw, 6rem);
		border-bottom: 1px solid var(--color-border);
		background:
			radial-gradient(circle at 15% 0%, var(--color-primary-glow), transparent 55%),
			var(--color-bg);
	}

	.hero__inner {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		max-width: 820px;
	}

	.hero__title {
		max-width: 18ch;
		margin: 0;
	}

	.hero__lead {
		max-width: 60ch;
		margin: 0;
	}

	.hero__actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-md);
		margin-top: var(--space-sm);
	}

	.section__lead {
		margin-bottom: var(--space-lg);
	}

	.demo-title {
		margin: var(--space-xl) 0 var(--space-md);
		font-size: var(--font-size-h5);
	}

	.demo-caption {
		display: block;
		margin-bottom: var(--space-md);
		font-size: var(--font-size-2xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: var(--tracking-caps);
		text-transform: uppercase;
		color: var(--color-text-muted);
	}

	.demo-h1 {
		font-size: var(--font-size-h1);
		margin-bottom: 0.35em;
	}

	.demo-h2 {
		font-size: var(--font-size-h2);
		margin-bottom: 0.35em;
	}

	.demo-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-md);
	}

	.demo-row_end {
		align-items: flex-end;
	}

	.palette {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
		gap: var(--space-md);
	}

	.palette__item {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
	}

	.palette__chip {
		height: 56px;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
	}

	.palette__name {
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
	}

	.palette__item code {
		font-size: var(--font-size-2xs);
		color: var(--color-text-muted);
		background: transparent;
		padding: 0;
	}

	.radio-demo {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		margin: 0;
		padding: 0;
		border: none;
	}

	.stepper-demo {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.stepper-demo__row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-md);
	}

	.demo-stack {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: var(--space-sm);
	}

	.demo-stack > :global(.button-group_grow) {
		align-self: stretch;
	}

	.gallery {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
		gap: var(--space-sm);
		margin-top: var(--space-md);
	}

	.gallery__item {
		padding: 0;
		border: none;
		border-radius: var(--radius-md);
		overflow: hidden;
		background: none;
		cursor: pointer;
		aspect-ratio: 1;
	}

	.gallery__item img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform var(--duration-slow) var(--easing-standard);
	}

	.gallery__item:hover img {
		transform: scale(1.05);
	}

	.modal-form {
		display: grid;
		gap: var(--space-md);
	}
</style>
