/**
 * ВНИМАНИЕ: файл сгенерирован. Правьте исходники и запускайте `node scripts/gen-docs.mjs`.
 */

import src_0 from '$lib/svelte/ui/Accordion/Accordion.svelte?raw';
import src_1 from '$lib/svelte/ui/Alert/Alert.svelte?raw';
import src_2 from '$lib/svelte/ui/Avatar/Avatar.svelte?raw';
import src_3 from '$lib/svelte/ui/Badge/Badge.svelte?raw';
import src_4 from '$lib/svelte/ui/ButtonGroup/ButtonGroup.svelte?raw';
import src_5 from '$lib/svelte/ui/Card/Card.svelte?raw';
import src_6 from '$lib/svelte/ui/Chat/Chat.svelte?raw';
import src_7 from '$lib/svelte/ui/ConfirmModal/ConfirmModal.svelte?raw';
import src_8 from '$lib/svelte/ui/Dropdown/Dropdown.svelte?raw';
import src_9 from '$lib/svelte/ui/GalleryModal/GalleryModal.svelte?raw';
import src_10 from '$lib/svelte/ui/Icon/Icon.svelte?raw';
import src_11 from '$lib/svelte/ui/Input/Input.svelte?raw';
import src_12 from '$lib/svelte/ui/Modal/Modal.svelte?raw';
import src_13 from '$lib/svelte/ui/ProductCard/ProductCard.svelte?raw';
import src_14 from '$lib/svelte/ui/ProfileCard/ProfileCard.svelte?raw';
import src_15 from '$lib/svelte/ui/Select/Select.svelte?raw';
import src_16 from '$lib/svelte/ui/Stepper/Stepper.svelte?raw';
import src_17 from '$lib/svelte/ui/Switch/Switch.svelte?raw';
import src_18 from '$lib/svelte/ui/TabSwitcher/TabSwitcher.svelte?raw';
import src_19 from '$lib/svelte/ui/Tabs/Tabs.svelte?raw';
import src_20 from '$lib/svelte/ui/Textarea/Textarea.svelte?raw';
import src_21 from '$lib/svelte/ui/ThemeToggle/ThemeToggle.svelte?raw';
import src_22 from '$lib/svelte/ui/Toast/Toast.svelte?raw';
import src_23 from '$lib/svelte/ui/Tooltip/Tooltip.svelte?raw';
import src_24 from '$lib/svelte/attachments/outsideClick/outsideClick.js?raw';
import src_25 from '$lib/svelte/attachments/pullDirection/pullDirection.js?raw';
import src_26 from '$lib/svelte/attachments/stickyDock/stickyDock.js?raw';
import src_27 from '$lib/css/index.css?raw';
import src_28 from '$lib/css/resets/normalizer/normalizer.css?raw';
import src_29 from '$lib/css/tokens/coreTokens/coreTokens.css?raw';
import src_30 from '$lib/css/themes/darkTheme/darkTheme.css?raw';
import src_31 from '$lib/css/themes/lightTheme/lightTheme.css?raw';
import src_32 from '$lib/css/global/appLayout/appLayout.css?raw';
import src_33 from '$lib/css/typography/typography.css?raw';
import src_34 from '$lib/css/components/buttons.css?raw';
import src_35 from '$lib/css/components/icons.css?raw';
import src_36 from '$lib/css/components/badges.css?raw';
import src_37 from '$lib/css/components/fields.css?raw';
import src_38 from '$lib/css/components/chat.css?raw';
import src_39 from '$lib/css/layers/reset.css?raw';
import src_40 from '$lib/css/layers/tokens.css?raw';
import src_41 from '$lib/css/layers/base.css?raw';
import src_42 from '$lib/css/layers/components.css?raw';
import src_43 from '$lib/css/layers/utilities.css?raw';
import src_44 from '$lib/css/utilities/utilities.css?raw';

export const registry = [
	{
		...{"slug":"accordion","name":"Accordion","layer":"ui","kind":"component","description":"Аккордеон на нативных <details>/<summary>: раскрытие по клику, режим одиночной и множественной открытости, собственный снаппет для тела пункта.","importPath":"import { Accordion } from 'babrs-ui';","file":"src/lib/svelte/ui/Accordion/Accordion.svelte","props":[{"name":"items","type":"Array<AccordionItem>","required":true,"defaultValue":"[]","description":"Пункты аккордеона","fields":[{"name":"id","type":"string","description":"Идентификатор пункта"},{"name":"title","type":"string","description":"Вопрос или заголовок"},{"name":"body","type":"string","description":"Текст ответа"}]},{"name":"allowMultiple","type":"boolean","required":false,"defaultValue":false,"description":"Разрешить несколько открытых пунктов","fields":null},{"name":"item","type":"Snippet<[AccordionItem]>","required":false,"defaultValue":null,"description":"Разметка содержимого пункта; без снаппета выводится entry.body","fields":null},{"name":"open","type":"string | null","required":false,"defaultValue":"null","description":"id открытого пункта (двусторонняя связь)","fields":null}],"notes":["При allowMultiple режим одиночной открытости (open) отключается — состояние ведётся внутренним множеством открытых id.","Стрелка-индикатор раскрывается поворачивающимся псевдоэлементом ::after, без иконок."],"exports":1},
		source: src_0
	},
	{
		...{"slug":"alert","name":"Alert","layer":"ui","kind":"component","description":"Панель-уведомление с иконкой по типу (info / success / warning / error), заголовком, текстом и опциональной кнопкой закрытия.","importPath":"import { Alert } from 'babrs-ui';","file":"src/lib/svelte/ui/Alert/Alert.svelte","props":[{"name":"children","type":"Snippet","required":false,"defaultValue":null,"description":"Содержимое вместо текста","fields":null},{"name":"dismissible","type":"boolean","required":false,"defaultValue":false,"description":"Показывать кнопку закрытия","fields":null},{"name":"onclose","type":"() => void","required":false,"defaultValue":null,"description":"Закрытие уведомления","fields":null},{"name":"text","type":"string","required":false,"defaultValue":null,"description":"Текст сообщения","fields":null},{"name":"title","type":"string","required":false,"defaultValue":null,"description":"Заголовок","fields":null},{"name":"type","type":"'info' | 'success' | 'warning' | 'error'","required":false,"defaultValue":"'info'","description":"Тип уведомления — определяет иконку и раскраску","fields":null}],"notes":["children выводится вместо пропса text; если заданы оба, wins children.","Контейнер получает role=\"status\" (role=\"alert\" для type = error) — корректно читается скринридерами."],"exports":1},
		source: src_1
	},
	{
		...{"slug":"avatar","name":"Avatar","layer":"ui","kind":"component","description":"Аватар пользователя: изображение, а при его отсутствии или ошибке загрузки — инициалы из имени. Может показывать индикатор статуса (онлайн, офлайн, занят).","importPath":"import { Avatar } from 'babrs-ui';","file":"src/lib/svelte/ui/Avatar/Avatar.svelte","props":[{"name":"alt","type":"string","required":false,"defaultValue":null,"description":"Альтернативный текст. Если задан — аватар получает role=\"img\" и aria-label; иначе скрыт от скринридеров","fields":null},{"name":"name","type":"string","required":false,"defaultValue":"''","description":"Имя: берутся первые буквы первых двух слов (например, «Иван Петров» → «ИП»)","fields":null},{"name":"shape","type":"'circle' | 'square'","required":false,"defaultValue":"circle","description":"Форма: круг или скруглённый квадрат","fields":null},{"name":"size","type":"'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'","required":false,"defaultValue":"md","description":"Размер: 24, 32, 40, 56, 80 и 96 px соответственно","fields":null},{"name":"src","type":"string","required":false,"defaultValue":null,"description":"Адрес изображения. Без него или при ошибке загрузки показываются инициалы","fields":null},{"name":"status","type":"'online' | 'offline' | 'busy' | null","required":false,"defaultValue":"null","description":"Индикатор статуса в правом нижнем углу; null — без индикатора","fields":null}],"notes":["Если не передан ни src, ни name, показывается точка-заглушка «·».","Ошибка загрузки изображения (onerror) переключает аватар на инициалы без перезагрузки компонента."],"exports":1},
		source: src_2
	},
	{
		...{"slug":"badge","name":"Badge","layer":"ui","kind":"component","description":"Небольшая метка статуса, счёта или сложности с цветовым тоном.","importPath":"import { Badge } from 'babrs-ui';","file":"src/lib/svelte/ui/Badge/Badge.svelte","props":[{"name":"children","type":"Snippet","required":true,"defaultValue":null,"description":"Текст бейджа","fields":null},{"name":"dot","type":"boolean","required":false,"defaultValue":"false","description":"Точка-индикатор перед текстом","fields":null},{"name":"label","type":"string","required":false,"defaultValue":null,"description":"Текст, если не используется снippet","fields":null},{"name":"size","type":"'sm' | 'md'","required":false,"defaultValue":"'md'","description":"Размер","fields":null},{"name":"tone","type":"'neutral' | 'primary' | 'success' | 'info' | 'danger'","required":false,"defaultValue":"neutral","description":"Цветовой тон бейджа","fields":null}],"notes":null,"exports":1},
		source: src_3
	},
	{
		...{"slug":"button-group","name":"ButtonGroup","layer":"ui","kind":"component","description":"Молекула: группа кнопок. Сама назначает кнопкам атомарные классы .button и .button_* (без Svelte-обёртки у кнопки), а раскладку и склейку задаёт в своих стилях.","importPath":"import { ButtonGroup } from 'babrs-ui';","file":"src/lib/svelte/ui/ButtonGroup/ButtonGroup.svelte","props":[{"name":"children","type":"import('svelte').Snippet","required":true,"defaultValue":null,"description":"Кнопки группы","fields":null},{"name":"attached","type":"boolean","required":false,"defaultValue":true,"description":"Склеить кнопки в один блок","fields":null},{"name":"grow","type":"boolean","required":false,"defaultValue":false,"description":"Растянуть группу на всю ширину, кнопки делят место поровну","fields":null},{"name":"label","type":"string","required":false,"defaultValue":null,"description":"Доступное имя группы","fields":null},{"name":"variant","type":"'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success'","required":false,"defaultValue":null,"description":"Вариант, который группа задаёт кнопкам без своего класса варианта","fields":null}],"notes":null,"exports":1},
		source: src_4
	},
	{
		...{"slug":"card","name":"Card","layer":"ui","kind":"component","description":"Универсальная карточка-контейнер: медиа-блок, четыре уровня внутренних отступов, тень и интерактивный режим (ссылка или кнопка-карточка).","importPath":"import { Card } from 'babrs-ui';","file":"src/lib/svelte/ui/Card/Card.svelte","props":[{"name":"children","type":"Snippet","required":true,"defaultValue":null,"description":"Содержимое карточки","fields":null},{"name":"elevated","type":"boolean","required":false,"defaultValue":false,"description":"Тень и подсветка при наведении","fields":null},{"name":"href","type":"string","required":false,"defaultValue":null,"description":"Адрес, если карточка ведёт на страницу; в этом случае корневой элемент — <a>","fields":null},{"name":"interactive","type":"boolean","required":false,"defaultValue":false,"description":"Карточка-ссылка или кнопка: приподнимается при наведении","fields":null},{"name":"media","type":"Snippet","required":false,"defaultValue":null,"description":"Медиа-блок над содержимым","fields":null},{"name":"padding","type":"'none' | 'sm' | 'md' | 'lg'","required":false,"defaultValue":"'md'","description":"Внутренние отступы","fields":null}],"notes":["interactive без href ведёт себя как кнопка (cursor: pointer); для навигации задавайте href.","При prefers-reduced-motion анимация приподняжения отключается."],"exports":1},
		source: src_5
	},
	{
		...{"slug":"chat","name":"Chat","layer":"ui","kind":"component","description":"Чат-виджет: шапка с аватаром собеседника и статусом, лента сообщений (снаппет ChatBubble), индикатор набора, быстрые подсказки и панель ввода с кнопкой отправки.","importPath":"import { Chat } from 'babrs-ui';","file":"src/lib/svelte/ui/Chat/Chat.svelte","props":[{"name":"avatar","type":"string","required":false,"defaultValue":null,"description":"Адрес аватара; без него показывается иконка","fields":null},{"name":"children","type":"Snippet","required":false,"defaultValue":null,"description":"Сообщения (ChatBubble)","fields":null},{"name":"footer","type":"Snippet","required":false,"defaultValue":null,"description":"Своя панель ввода вместо стандартной","fields":null},{"name":"height","type":"number","required":false,"defaultValue":320,"description":"Высота области сообщений в пикселях","fields":null},{"name":"onquick","type":"(text: string) => void","required":false,"defaultValue":null,"description":"Нажатие на быструю подсказку","fields":null},{"name":"onsend","type":"(text: string) => void","required":false,"defaultValue":null,"description":"Отправка сообщения","fields":null},{"name":"placeholder","type":"string","required":false,"defaultValue":"'Напишите сообщение…'","description":"Подсказка в поле ввода","fields":null},{"name":"quickActions","type":"Array<string>","required":false,"defaultValue":"[]","description":"Быстрые подсказки под полем ввода","fields":null},{"name":"status","type":"string","required":false,"defaultValue":null,"description":"Статус собеседника, например «Онлайн»","fields":null},{"name":"title","type":"string","required":false,"defaultValue":"'Ассистент'","description":"Имя собеседника в шапке","fields":null},{"name":"typing","type":"boolean","required":false,"defaultValue":false,"description":"Показывать индикатор набора","fields":null},{"name":"value","type":"string","required":false,"defaultValue":"''","description":"Текст поля ввода (двусторонняя связь)","fields":null}],"notes":["Лента автоматически прокручивается к последнему сообщению.","После отправки через onsend поле чистится, если value двусторонняя связь.","Быстрые подсказки выводят как чипы над полем ввода; клик вызывает onquick с текстом чипа."],"exports":1},
		source: src_6
	},
	{
		...{"slug":"confirm-modal","name":"ConfirmModal","layer":"ui","kind":"component","description":"Диалог подтверждения на базе Modal: вопрос с кнопками «Отмена» и подтверждения, флажок, режим уведомления.","importPath":"import { ConfirmModal } from 'babrs-ui';","file":"src/lib/svelte/ui/ConfirmModal/ConfirmModal.svelte","props":[],"notes":null,"exports":1},
		source: src_7
	},
	{
		...{"slug":"dropdown","name":"Dropdown","layer":"ui","kind":"component","description":"Выпадающее меню на нативном popover: снаппет-триггер, пункты с иконками, разделителями и опасными действиями; позиция фиксируется относительно триггера при открытии и при прокрутке.","importPath":"import { Dropdown } from 'babrs-ui';","file":"src/lib/svelte/ui/Dropdown/Dropdown.svelte","props":[{"name":"trigger","type":"Snippet","required":true,"defaultValue":null,"description":"Содержимое кнопки-триггера","fields":null},{"name":"align","type":"'start' | 'end'","required":false,"defaultValue":"'start'","description":"Выравнивание меню по триггеру","fields":null},{"name":"items","type":"Array<MenuItem>","required":false,"defaultValue":"[]","description":"Пункты меню","fields":[{"name":"id","type":"string","description":"Идентификатор"},{"name":"label","type":"string","description":"Текст пункта"},{"name":"icon","type":"string","description":"Имя иконки"},{"name":"onSelect","type":"() => void","description":"Действие при выборе"},{"name":"danger","type":"boolean","description":"Опасное действие"},{"name":"divider","type":"boolean","description":"Разделитель вместо пункта"}]},{"name":"label","type":"string","required":false,"defaultValue":"'Меню'","description":"Доступное имя меню (aria-label)","fields":null}],"notes":["Меню живёт в <popover> — закрывается кликом вне и Escape.","Позиция пересчитывается при каждом open: при прокрутке страницы открытое меню не «отстает» от триггера."],"exports":1},
		source: src_8
	},
	{
		...{"slug":"gallery-modal","name":"GalleryModal","layer":"ui","kind":"component","description":"Модальная галерея с переходами назад и вперёд: кнопки, стрелки клавиатуры и свайп.","importPath":"import { GalleryModal } from 'babrs-ui';","file":"src/lib/svelte/ui/GalleryModal/GalleryModal.svelte","props":[],"notes":null,"exports":1},
		source: src_9
	},
	{
		...{"slug":"icon","name":"Icon","layer":"ui","kind":"component","description":"Иконка из набора кита: рисует `<svg class=\"icon\">`, цвет наследует от текста, размер берёт из токена `--icon-md` (24px). Модификаторы `icon_sm`, `icon_lg`, `icon_muted`, `icon_primary` — обычные классы, поэтому в чистом HTML достаточно того же `<svg class=\"icon\">`.","importPath":"import { Icon } from 'babrs-ui';","file":"src/lib/svelte/ui/Icon/Icon.svelte","props":[{"name":"name","type":"string","required":true,"defaultValue":null,"description":"Имя иконки из набора `ICONS`: `settings`, `search`, `plus`, `download`, `trash`, `refresh`…","fields":null},{"name":"class: className","type":"unknown","required":false,"defaultValue":"''","description":"","fields":null},{"name":"label","type":"string","required":false,"defaultValue":null,"description":"Доступное имя. Без него иконка помечается `aria-hidden` и считается декоративной","fields":null},{"name":"size","type":"number","required":false,"defaultValue":null,"description":"Размер в пикселях. Не задан — работает токен `--icon-md` (24px), а внутри `.button_sm` иконка сама становится 16px","fields":null},{"name":"stroke","type":"number","required":false,"defaultValue":2,"description":"Толщина обводки в единицах viewBox 24×24","fields":null}],"notes":null,"exports":2},
		source: src_10
	},
	{
		...{"slug":"input","name":"Input","layer":"ui","kind":"component","description":"Строка ввода: обёртка над `<input class=\"input\">` для двусторонней связи и подсказки под полем. Лейбл не рисует — поле оборачивается в `<label class=\"field\">` на уровне родителя.","importPath":"import { Input } from 'babrs-ui';","file":"src/lib/svelte/ui/Input/Input.svelte","props":[{"name":"class: className","type":"unknown","required":false,"defaultValue":"''","description":"","fields":null},{"name":"error","type":"string","required":false,"defaultValue":null,"description":"Текст ошибки: включает `.input_error` и `.hint_error`, ставит `aria-invalid`.","fields":null},{"name":"hint","type":"string","required":false,"defaultValue":null,"description":"Подсказка под полем: класс `.hint`.","fields":null},{"name":"success","type":"string","required":false,"defaultValue":null,"description":"Текст успешной проверки: включает `.input_success` и `.hint_success`. Игнорируется при `error`.","fields":null},{"name":"type","type":"string","required":false,"defaultValue":"'text'","description":"Тип поля: text, email, password, search, number, tel, url.","fields":null},{"name":"value","type":"string","required":false,"defaultValue":"''","description":"Значение поля, двусторонняя связь через `bind:value`.","fields":null}],"notes":["Атрибуты `<input>` (`name`, `placeholder`, `required`, `disabled`, `autocomplete`, `oninput` и остальные) пробрасываются на элемент как есть.","Если подсказка не нужна, вместо компонента можно писать `<input class=\"input\">` — вид тот же."],"exports":1},
		source: src_11
	},
	{
		...{"slug":"modal","name":"Modal","layer":"ui","kind":"component","description":"Модальное окно с затемнённым фоном. Закрывается кнопкой, клавишей Escape и нажатием на фон.","importPath":"import { Modal } from 'babrs-ui';","file":"src/lib/svelte/ui/Modal/Modal.svelte","props":[{"name":"children","type":"Snippet","required":true,"defaultValue":null,"description":"Содержимое окна","fields":null},{"name":"description","type":"unknown","required":true,"defaultValue":null,"description":"","fields":null},{"name":"footer","type":"unknown","required":true,"defaultValue":null,"description":"","fields":null},{"name":"onclose","type":"function","required":true,"defaultValue":null,"description":"Закрывает окно","fields":null},{"name":"title","type":"unknown","required":true,"defaultValue":null,"description":"","fields":null},{"name":"hideClose","type":"unknown","required":false,"defaultValue":"false","description":"","fields":null},{"name":"label","type":"string","required":false,"defaultValue":null,"description":"Подпись окна, если заголовка нет","fields":null},{"name":"labelledby","type":"string","required":false,"defaultValue":null,"description":"id элемента с заголовком окна","fields":null},{"name":"open","type":"unknown","required":false,"defaultValue":"$bindable(true)","description":"","fields":null},{"name":"size","type":"unknown","required":false,"defaultValue":"'md'","description":"","fields":null}],"notes":null,"exports":1},
		source: src_12
	},
	{
		...{"slug":"product-card","name":"ProductCard","layer":"ui","kind":"component","description":"Карточка товара: изображение с бейджем, надзаголовок, название, описание, цена и старая цена, действие в подвале.","importPath":"import { ProductCard } from 'babrs-ui';","file":"src/lib/svelte/ui/ProductCard/ProductCard.svelte","props":[{"name":"title","type":"string","required":true,"defaultValue":null,"description":"Название","fields":null},{"name":"action","type":"Snippet","required":false,"defaultValue":null,"description":"Кнопка или ссылка в подвале карточки","fields":null},{"name":"badge","type":"string","required":false,"defaultValue":null,"description":"Бейдж на изображении","fields":null},{"name":"badgeTone","type":"'primary' | 'success' | 'warning' | 'info' | 'danger' | 'neutral'","required":false,"defaultValue":"'primary'","description":"Тон бейджа","fields":null},{"name":"description","type":"string","required":false,"defaultValue":null,"description":"Короткое описание","fields":null},{"name":"eyebrow","type":"string","required":false,"defaultValue":null,"description":"Надзаголовок: категория или тип","fields":null},{"name":"href","type":"string","required":false,"defaultValue":null,"description":"Ссылка карточки","fields":null},{"name":"image","type":"string","required":false,"defaultValue":null,"description":"Адрес изображения","fields":null},{"name":"imageAlt","type":"string","required":false,"defaultValue":"''","description":"Альтернативный текст изображения","fields":null},{"name":"oldPrice","type":"string","required":false,"defaultValue":null,"description":"Старая цена (зачёркивается)","fields":null},{"name":"price","type":"string","required":false,"defaultValue":null,"description":"Цена","fields":null}],"notes":["Без image медиа-блок не рендерится — карточка занимает только контент."],"exports":1},
		source: src_13
	},
	{
		...{"slug":"profile-card","name":"ProfileCard","layer":"ui","kind":"component","description":"Карточка профиля: аватар, имя, роль, строка статистики (значения с подписями) и действие.","importPath":"import { ProfileCard } from 'babrs-ui';","file":"src/lib/svelte/ui/ProfileCard/ProfileCard.svelte","props":[{"name":"name","type":"string","required":true,"defaultValue":null,"description":"Имя","fields":null},{"name":"action","type":"Snippet","required":false,"defaultValue":null,"description":"Кнопка действия","fields":null},{"name":"avatar","type":"string","required":false,"defaultValue":null,"description":"Адрес аватара","fields":null},{"name":"role","type":"string","required":false,"defaultValue":null,"description":"Роль или профессия","fields":null},{"name":"stats","type":"Array<Stat>","required":false,"defaultValue":"[]","description":"Показатели","fields":[{"name":"value","type":"string","description":"Значение"},{"name":"label","type":"string","description":"Подпись"}]}],"notes":null,"exports":1},
		source: src_14
	},
	{
		...{"slug":"select","name":"Select","layer":"ui","kind":"component","description":"Выпадающий список: обёртка над `<select class=\"select\">` для связи значения и списка вариантов. Стрелка нарисована фоном — обёртки и иконки нет. Лейбл не рисует.","importPath":"import { Select } from 'babrs-ui';","file":"src/lib/svelte/ui/Select/Select.svelte","props":[{"name":"class: className","type":"unknown","required":false,"defaultValue":"''","description":"","fields":null},{"name":"error","type":"string","required":false,"defaultValue":null,"description":"Текст ошибки: включает `.select_error` и `.hint_error`.","fields":null},{"name":"hint","type":"string","required":false,"defaultValue":null,"description":"Подсказка под полем: класс `.hint`.","fields":null},{"name":"options","type":"Array<Option>","required":false,"defaultValue":"[]","description":"Варианты списка","fields":[{"name":"value","type":"string","description":"Значение варианта."},{"name":"label","type":"string","description":"Подпись варианта."},{"name":"disabled","type":"boolean","description":"Вариант недоступен для выбора."}]},{"name":"placeholder","type":"string","required":false,"defaultValue":null,"description":"Пункт-заглушка с пустым значением; показывается, пока ничего не выбрано.","fields":null},{"name":"success","type":"string","required":false,"defaultValue":null,"description":"Текст успешной проверки: включает `.select_success` и `.hint_success`.","fields":null},{"name":"value","type":"string","required":false,"defaultValue":"''","description":"Выбранное значение, двусторонняя связь через `bind:value`.","fields":null}],"notes":["Атрибуты `<select>` (`name`, `required`, `disabled`, `onchange`) пробрасываются на элемент.","Для нативного списка достаточно `<select class=\"select\">` — компонент нужен ради массива вариантов и подсказки."],"exports":1},
		source: src_15
	},
	{
		...{"slug":"stepper","name":"Stepper","layer":"ui","kind":"component","description":"Счётчик с кнопками «−» и «+» по краям и редактируемым полем ввода значения по центру.","importPath":"import { Stepper } from 'babrs-ui';","file":"src/lib/svelte/ui/Stepper/Stepper.svelte","props":[{"name":"label","type":"string","required":true,"defaultValue":null,"description":"Название счётчика для вспомогательных технологий","fields":null},{"name":"value","type":"number","required":true,"defaultValue":"$bindable(1)","description":"Текущее значение (двусторонняя связь)","fields":null},{"name":"max","type":"number","required":false,"defaultValue":20,"description":"Максимальное значение","fields":null},{"name":"min","type":"number","required":false,"defaultValue":1,"description":"Минимальное значение","fields":null},{"name":"onchange","type":"function","required":false,"defaultValue":null,"description":"Вызывается после изменения","fields":null},{"name":"step","type":"number","required":false,"defaultValue":1,"description":"Шаг изменения","fields":null},{"name":"width","type":"number | string","required":false,"defaultValue":"fit-content","description":"Ширина контролла: число (px) или любое CSS-значение","fields":null}],"notes":null,"exports":1},
		source: src_16
	},
	{
		...{"slug":"switch","name":"Switch","layer":"ui","kind":"component","description":"Переключатель вкл/выкл. Нативного <input type=\"switch\"> в HTML нет: компонент связывает чекбокс с role=\"switch\" и трек-атом .switch, поэтому состояние и доступность работают из коробки. Разметку без JS можно собрать и вручную: <label class=\"switch\"><input type=\"checkbox\" role=\"switch\"><span class=\"switch__track\"></span>Текст</label>.","importPath":"import { Switch } from 'babrs-ui';","file":"src/lib/svelte/ui/Switch/Switch.svelte","props":[{"name":"ariaLabel","type":"string","required":false,"defaultValue":null,"description":"Доступное имя, когда видимой подписи нет. Игнорируется при переданном `label`.","fields":null},{"name":"checked","type":"boolean","required":false,"defaultValue":"false","description":"Состояние переключателя, двусторонняя связь через `bind:checked`.","fields":null},{"name":"description","type":"string","required":false,"defaultValue":null,"description":"Пояснение мелким шрифтом под подписью.","fields":null},{"name":"disabled","type":"boolean","required":false,"defaultValue":"false","description":"Блокирует переключатель и приглушает его через `.switch:has(input:disabled)`.","fields":null},{"name":"id","type":"string","required":false,"defaultValue":"uid","description":"Идентификатор контрола","fields":null},{"name":"label","type":"string","required":false,"defaultValue":null,"description":"Видимая подпись справа от трека. Клик по ней переключает состояние — она внутри <label>.","fields":null},{"name":"name","type":"string","required":false,"defaultValue":null,"description":"Имя поля: значение уйдёт в FormData, если переключатель включён.","fields":null},{"name":"onchange","type":"(checked: boolean) => void","required":false,"defaultValue":null,"description":"Вызывается после переключения с новым состоянием.","fields":null},{"name":"value","type":"string","required":false,"defaultValue":null,"description":"Значение поля для отправки формы.","fields":null}],"notes":["Атрибуты `<input>` (`required`, `autocomplete`, `onfocus`, `data-*` и остальные) пробрасываются на элемент как есть.","Вид полностью в CSS-атоме `.switch` и `.switch__track`, включая `:focus-visible` и `prefers-reduced-motion`-совместимые переходы — переопределяйте тему токенами, а не стилями компонента.","Если состояние не нужно связывать с родителем, компонент можно не подключать: атом `.switch` работает на чистой разметке."],"exports":1},
		source: src_17
	},
	{
		...{"slug":"tab-switcher","name":"TabSwitcher","layer":"ui","kind":"component","description":"Переключатель разделов в виде пилюль-ссылок. По умолчанию липкий: прячется при прокрутке вниз.","importPath":"import { TabSwitcher } from 'babrs-ui';","file":"src/lib/svelte/ui/TabSwitcher/TabSwitcher.svelte","props":[{"name":"active","type":"string","required":true,"defaultValue":null,"description":"id активной вкладки","fields":null},{"name":"items","type":"Array<{ id: string, href: string, label: string }>","required":true,"defaultValue":"[]","description":"Вкладки переключателя","fields":null},{"name":"label","type":"string","required":true,"defaultValue":null,"description":"Название навигации для вспомогательных технологий","fields":null},{"name":"sticky","type":"boolean","required":false,"defaultValue":true,"description":"Липкое поведение при прокрутке (attachment stickyDock)","fields":null}],"notes":null,"exports":1},
		source: src_18
	},
	{
		...{"slug":"tabs","name":"Tabs","layer":"ui","kind":"component","description":"Вкладки со списком items, счётчиками у подписей, двумя вариантами оформления и двусторонней связью активной вкладки.","importPath":"import { Tabs } from 'babrs-ui';","file":"src/lib/svelte/ui/Tabs/Tabs.svelte","props":[{"name":"items","type":"Array<TabItem>","required":true,"defaultValue":"[]","description":"Вкладки","fields":[{"name":"id","type":"string","description":"Идентификатор вкладки"},{"name":"label","type":"string","description":"Подпись вкладки"},{"name":"count","type":"string","description":"Счётчик или метка справа от подписи"}]},{"name":"active","type":"string","required":false,"defaultValue":"id первой вкладки","description":"id активной вкладки (двусторонняя связь)","fields":null},{"name":"children","type":"Snippet","required":false,"defaultValue":null,"description":"Содержимое, если панель не задана","fields":null},{"name":"label","type":"string","required":false,"defaultValue":"'Вкладки'","description":"Доступное имя списка вкладок","fields":null},{"name":"panel","type":"Snippet<[string]>","required":false,"defaultValue":null,"description":"Содержимое активной вкладки (получает id вкладки)","fields":null},{"name":"variant","type":"'underline' | 'pill'","required":false,"defaultValue":"'underline'","description":"Оформление: подчёркивание или заливка","fields":null}],"notes":["panel и children взаимоисключающие: panel имеет приоритет и получает id активной вкладки как аргумент.","Ключевым навигациями по вкладкам управляют roving tabindex и стрелки."],"exports":1},
		source: src_19
	},
	{
		...{"slug":"textarea","name":"Textarea","layer":"ui","kind":"component","description":"Многострочное поле: обёртка над `<textarea class=\"textarea\">` для двусторонней связи и подсказки. Лейбл не рисует — поле оборачивается в `<label class=\"field\">`.","importPath":"import { Textarea } from 'babrs-ui';","file":"src/lib/svelte/ui/Textarea/Textarea.svelte","props":[{"name":"class: className","type":"unknown","required":false,"defaultValue":"''","description":"","fields":null},{"name":"error","type":"string","required":false,"defaultValue":null,"description":"Текст ошибки: включает `.textarea_error` и `.hint_error`.","fields":null},{"name":"hint","type":"string","required":false,"defaultValue":null,"description":"Подсказка под полем: класс `.hint`.","fields":null},{"name":"rows","type":"number","required":false,"defaultValue":"3","description":"Число строк по умолчанию.","fields":null},{"name":"success","type":"string","required":false,"defaultValue":null,"description":"Текст успешной проверки: включает `.textarea_success` и `.hint_success`.","fields":null},{"name":"value","type":"string","required":false,"defaultValue":"''","description":"Значение поля, двусторонняя связь через `bind:value`.","fields":null}],"notes":["Атрибуты `<textarea>` (`name`, `placeholder`, `maxlength`, `required`) пробрасываются на элемент.","Высота задаётся классом `.textarea` и `rows`; тянуть за угол можно — `resize: vertical` уже включён."],"exports":1},
		source: src_20
	},
	{
		...{"slug":"theme-toggle","name":"ThemeToggle","layer":"ui","kind":"component","description":"Переключатель светлой/тёмной темы в виде кнопки-тумблера с иконками солнца и луны. Работает через модуль js/theme.","importPath":"import { ThemeToggle } from 'babrs-ui';","file":"src/lib/svelte/ui/ThemeToggle/ThemeToggle.svelte","props":[{"name":"label","type":"string","required":false,"defaultValue":"'Переключить тему'","description":"Доступное имя переключателя (aria-label)","fields":null}],"notes":["Состояние темы живёт в рантайм-модуле js/theme (один экземпляр на приложение), здесь только переключение.","Инициализация темы из localStorage — за вызовом theme.init() на onMount.","role=\"switch\" + aria-checked отражают текущий режим."],"exports":1},
		source: src_21
	},
	{
		...{"slug":"toast","name":"Toast","layer":"ui","kind":"component","description":"Стек всплывающих уведомлений: монтируется один раз в layout, вызывается из любого места через публичный объект toast (toast.success / toast.error / ...).","importPath":"import { Toast } from 'babrs-ui';","file":"src/lib/svelte/ui/Toast/Toast.svelte","props":[{"name":"position","type":"'top-right' | 'top-center' | 'bottom-right' | 'bottom-center'","required":false,"defaultValue":"'top-right'","description":"Позиция стека на экране","fields":null}],"notes":["Публичное API экспортируется из пакета: import { toast } from 'babrs-ui'; — toast.show({ type, title, message, duration }), toast.success/error/warning/info(title, message, { duration }), toast.dismiss(id), toast.clear().","К каждому компоненту Toast создаётся своя стора (createToastStore) — экземпляры уведомлений независимы друг от друга.","По умолчанию уведомление живёт 4000 мс, на экране одновременно максимум 4 — лишние срезаются.","Контент читается как aria-live='polite', у ошибок role='alert'."],"exports":1},
		source: src_22
	},
	{
		...{"slug":"tooltip","name":"Tooltip","layer":"ui","kind":"component","description":"Появляющаяся при наведении подсказка: пузырь с текстом позиционируется над или под элементом-обёртке.","importPath":"import { Tooltip } from 'babrs-ui';","file":"src/lib/svelte/ui/Tooltip/Tooltip.svelte","props":[{"name":"children","type":"Snippet","required":true,"defaultValue":null,"description":"Элемент, к которому привязана подсказка","fields":null},{"name":"text","type":"string","required":true,"defaultValue":null,"description":"Текст подсказки","fields":null},{"name":"placement","type":"'top' | 'bottom'","required":false,"defaultValue":"'top'","description":"Положение относительно элемента","fields":null}],"notes":["Показывается на focus — элемент-обёртка остаётся фокусируемым."],"exports":1},
		source: src_23
	},
	{
		...{"slug":"outside-click","name":"outsideClick","layer":"attachments","kind":"attachment","description":"Attachment для Svelte: вызывает обработчик, когда пользователь нажимает вне узла. Один объект настроек, чистый слушатель на документе и автоматическая отписка.","importPath":"import { outsideClick } from 'babrs-ui';","file":"src/lib/svelte/attachments/outsideClick/outsideClick.js","props":[{"name":"options","type":"object","required":false,"defaultValue":"{}","description":"Настройки: обработчик, исключения и тип события","fields":[{"name":"onoutside","type":"(node: HTMLElement, event: Event) => void","optional":true,"description":"Срабатывает при нажатии вне узла. Получает сам узел и исходное событие."},{"name":"ignore","type":"string","optional":true,"description":"CSS-селектор исключений: нажатие по этим элементам считается внутренним. Удобно для кнопки-триггера, которая лежит вне панели."},{"name":"capture","type":"boolean","optional":true,"default":"true","description":"Слушать в фазе перехвата — обработчик срабатывает раньше кликов внутри документа."},{"name":"event","type":"'click' | 'pointerdown' | 'mousedown'","optional":true,"default":"click","description":"Тип события, по которому ловится нажатие. pointerdown закрывает панель раньше, чем успевает сработать фокус внутри."}]}],"notes":null,"returns":{"type":"(node: HTMLElement) => () => void","description":"Функция-attachment для {@attach outsideClick(...)}, возвращает отписку"}},
		source: src_24
	},
	{
		...{"slug":"pull-direction","name":"pullDirection","layer":"attachments","kind":"attachment","description":"Attachment для Svelte: распознаёт свайп (left, right, up, down) по узлу через pointer, touch или mouse события. Принимает один объект настроек.","importPath":"import { pullDirection } from 'babrs-ui';","file":"src/lib/svelte/attachments/pullDirection/pullDirection.js","props":[{"name":"options","type":"object","required":false,"defaultValue":"{}","description":"Настройки распознавания жеста","fields":[{"name":"onswipe","type":"(detail: { direction, dx, dy, axis, input, originalEvent }) => void","optional":true,"description":"Вызывается при смене направления жеста. detail.direction — 'left' | 'right' | 'up' | 'down', detail.axis — 'x' | 'y', detail.input — 'touch' | 'pointer' | 'mouse'."},{"name":"threshold","type":"number","optional":true,"default":"12","description":"Минимальное смещение в пикселях, после которого жест считается свайпом."},{"name":"continuous","type":"boolean","optional":true,"default":"false","description":"Вызывать обработчик на каждое движение, а не только при смене направления."},{"name":"preventScroll","type":"boolean","optional":true,"default":"true","description":"Гасить прокрутку страницы во время жеста."},{"name":"touchAction","type":"string | false","optional":true,"default":"none","description":"Значение CSS-свойства touch-action на узле. false — не трогать стиль."},{"name":"ignore","type":"string","optional":true,"default":"button, a, input, textarea, select, option, label, [contenteditable=\"true\"], [data-pull-ignore]","description":"Селектор элементов, с которых жест не начинается."}]}],"notes":null,"returns":{"type":"(node: HTMLElement) => () => void","description":"Функция-attachment для {@attach pullDirection(...)}, возвращает отписку"}},
		source: src_25
	},
	{
		...{"slug":"sticky-dock","name":"stickyDock","layer":"attachments","kind":"attachment","description":"Attachment для Svelte: липкая панель прячется при прокрутке вниз и появляется при прокрутке вверх. Принимает один объект настроек.","importPath":"import { stickyDock } from 'babrs-ui';","file":"src/lib/svelte/attachments/stickyDock/stickyDock.js","props":[{"name":"options","type":"object","required":false,"defaultValue":"{}","description":"Сторона прилипания и отступ от края","fields":[{"name":"side","type":"'top' | 'bottom'","optional":true,"default":"top","description":"К какому краю прилипает панель. bottom удобен для мобильных таб-баров."},{"name":"offset","type":"number | string","optional":true,"default":"0","description":"Отступ от края: число в пикселях или любое CSS-значение строкой, например '4rem'."}]}],"notes":null,"returns":{"type":"(node: HTMLElement) => (() => void) | undefined","description":"Функция-attachment для {@attach stickyDock(...)}, возвращает отписку"}},
		source: src_26
	},
	{
		...{"slug":"layers","name":"Слои стилей","layer":"css","kind":"styles","description":"Точка входа: собирает @layer в фиксированном порядке reset → tokens → base → components → utilities. Подключается один раз в корневом layout.","importPath":"@import 'babrs-ui/styles';","file":"src/lib/css/index.css","props":[],"cssKey":"layers"},
		source: src_27
	},
	{
		...{"slug":"normalizer","name":"Normalizer","layer":"css","kind":"styles","description":"Системный сброс стилей браузера: типографика, списки, медиа и элементы форм.","importPath":"/* resets/normalizer/normalizer.css — подключается вместе с 'babrs-ui/styles' */","file":"src/lib/css/resets/normalizer/normalizer.css","props":[],"cssKey":"normalizer"},
		source: src_28
	},
	{
		...{"slug":"tokens","name":"Core-токены","layer":"css","kind":"styles","description":"Палитра, отступы, радиусы, тени, тайминги и размеры шрифтов. Единственный источник числовых значений — в компонентах не должно быть магических констант.","importPath":"/* tokens/coreTokens/coreTokens.css — подключается вместе с 'babrs-ui/styles' */","file":"src/lib/css/tokens/coreTokens/coreTokens.css","props":[],"cssKey":"tokens"},
		source: src_29
	},
	{
		...{"slug":"dark-theme","name":"Тёмная тема","layer":"css","kind":"styles","description":"Переопределение семантических токенов для [data-theme=\"dark\"]. Ключи те же, меняются только значения.","importPath":"@import 'babrs-ui/styles/themes/darkTheme';","file":"src/lib/css/themes/darkTheme/darkTheme.css","props":[],"cssKey":"dark-theme"},
		source: src_30
	},
	{
		...{"slug":"light-theme","name":"Светлая тема","layer":"css","kind":"styles","description":"Отдельный файл токенов цвета. Скопируйте его, поменяйте значения и подключите вместо штатного — структура токенов останется в ядре, поэтому своя палитра не ломает геометрию. Готовый файл собирается в редакторе темы.","importPath":"@import 'babrs-ui/styles/themes/lightTheme';","file":"src/lib/css/themes/lightTheme/lightTheme.css","props":[],"cssKey":"light-theme"},
		source: src_31
	},
	{
		...{"slug":"app-layout","name":"Каркас приложения","layer":"css","kind":"styles","description":"Базовые правила html, body и корневой обёртки приложения с учётом высоты вьюпорта.","importPath":"/* global/appLayout/appLayout.css — подключается вместе с 'babrs-ui/styles' */","file":"src/lib/css/global/appLayout/appLayout.css","props":[],"cssKey":"app-layout"},
		source: src_32
	},
	{
		...{"slug":"typography","name":"Типографика","layer":"css","kind":"styles","description":"Заголовки, абзацы, ссылки и списки — через токены, без классов-обёрток.","importPath":"/* typography/typography.css — подключается вместе с 'babrs-ui/styles' */","file":"src/lib/css/typography/typography.css","props":[],"cssKey":"typography"},
		source: src_33
	},
	{
		...{"slug":"buttons","name":"Кнопки (атом)","layer":"css","kind":"styles","description":"Глобальный атом .button и модификаторы варианта, размера и состояния. Работает на обычном <button> без Svelte.","importPath":"/* components/buttons.css — подключается вместе с 'babrs-ui/styles' */","file":"src/lib/css/components/buttons.css","props":[],"cssKey":"buttons"},
		source: src_34
	},
	{
		...{"slug":"icons","name":"Иконки (атом)","layer":"css","kind":"styles","description":"Атом .icon для <svg>: 24px по умолчанию, цвет от currentColor, модификаторы .icon_sm, .icon_lg, .icon_muted, .icon_primary. Компонент Icon рисует такой же svg и нужен только ради набора готовых путей.","importPath":"/* components/icons.css — подключается вместе с 'babrs-ui/styles' */","file":"src/lib/css/components/icons.css","props":[],"cssKey":"icons"},
		source: src_35
	},
	{
		...{"slug":"badges","name":"Бейджи (атом)","layer":"css","kind":"styles","description":"Атом .badge с тонами и размерами — общий стиль для любых меток статуса.","importPath":"/* components/badges.css — подключается вместе с 'babrs-ui/styles' */","file":"src/lib/css/components/badges.css","props":[],"cssKey":"badges"},
		source: src_36
	},
	{
		...{"slug":"fields","name":"Поля формы","layer":"css","kind":"styles","description":"Атомы полей: .input, .textarea, .select, .hint с состояниями _error и _success, а также .check и .switch на нативных input. Лейбл ставится на уровне родителя.","importPath":"/* components/fields.css — подключается вместе с 'babrs-ui/styles' */","file":"src/lib/css/components/fields.css","props":[],"cssKey":"fields"},
		source: src_37
	},
	{
		...{"slug":"chat","name":"Сообщения чата (атом)","layer":"css","kind":"styles","description":"Атом .chat-message с аватаром и пузырём для левой и правой стороны. Позволяет собрать ленту сообщений обычной разметкой внутри <Chat>.","importPath":"/* components/chat.css — подключается вместе с 'babrs-ui/styles' */","file":"src/lib/css/components/chat.css","props":[],"cssKey":"chat"},
		source: src_38
	},
	{
		...{"slug":"layer-reset","name":"Слой reset","layer":"css","kind":"styles","description":"Послойная точка входа: только сброс браузерных стилей. Подключайте, когда нужна нормализация кита без компонентов.","importPath":"@import 'babrs-ui/styles/layers/reset';","file":"src/lib/css/layers/reset.css","props":[],"cssKey":"layer-reset"},
		source: src_39
	},
	{
		...{"slug":"layer-tokens","name":"Слой tokens","layer":"css","kind":"styles","description":"Послойная точка входа: структурные токены и обе темы. Нужна своя палитра — подключите файл темы напрямую и не тяните этот.","importPath":"@import 'babrs-ui/styles/layers/tokens';","file":"src/lib/css/layers/tokens.css","props":[],"cssKey":"layer-tokens"},
		source: src_40
	},
	{
		...{"slug":"layer-base","name":"Слой base","layer":"css","kind":"styles","description":"Послойная точка входа: каркас html/body, контейнер и типографика без компонентов.","importPath":"@import 'babrs-ui/styles/layers/base';","file":"src/lib/css/layers/base.css","props":[],"cssKey":"layer-base"},
		source: src_41
	},
	{
		...{"slug":"layer-components","name":"Слой components","layer":"css","kind":"styles","description":"Послойная точка входа: только атомарные классы. Разметка своя, вид — из кита.","importPath":"@import 'babrs-ui/styles/layers/components';","file":"src/lib/css/layers/components.css","props":[],"cssKey":"layer-components"},
		source: src_42
	},
	{
		...{"slug":"layer-utilities","name":"Слой utilities","layer":"css","kind":"styles","description":"Послойная точка входа: сетки, стек, контейнер и отступы.","importPath":"@import 'babrs-ui/styles/layers/utilities';","file":"src/lib/css/layers/utilities.css","props":[],"cssKey":"layer-utilities"},
		source: src_43
	},
	{
		...{"slug":"utilities","name":"Утилиты раскладки","layer":"css","kind":"styles","description":"Контейнер, сетки, стек, отступы и служебные классы-помощники.","importPath":"/* utilities/utilities.css — подключается вместе с 'babrs-ui/styles' */","file":"src/lib/css/utilities/utilities.css","props":[],"cssKey":"utilities"},
		source: src_44
	},
];

export const byLayer = (layer) => registry.filter((entry) => entry.layer === layer);
export const bySlug = (slug) => registry.find((entry) => entry.slug === slug);
