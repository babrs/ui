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
import src_7 from '$lib/svelte/ui/Checkbox/Checkbox.svelte?raw';
import src_8 from '$lib/svelte/ui/ConfirmModal/ConfirmModal.svelte?raw';
import src_9 from '$lib/svelte/ui/Dropdown/Dropdown.svelte?raw';
import src_10 from '$lib/svelte/ui/GalleryModal/GalleryModal.svelte?raw';
import src_11 from '$lib/svelte/ui/Icon/Icon.svelte?raw';
import src_12 from '$lib/svelte/ui/Input/Input.svelte?raw';
import src_13 from '$lib/svelte/ui/Modal/Modal.svelte?raw';
import src_14 from '$lib/svelte/ui/ProductCard/ProductCard.svelte?raw';
import src_15 from '$lib/svelte/ui/ProfileCard/ProfileCard.svelte?raw';
import src_16 from '$lib/svelte/ui/Radio/Radio.svelte?raw';
import src_17 from '$lib/svelte/ui/Select/Select.svelte?raw';
import src_18 from '$lib/svelte/ui/Stepper/Stepper.svelte?raw';
import src_19 from '$lib/svelte/ui/Switch/Switch.svelte?raw';
import src_20 from '$lib/svelte/ui/TabSwitcher/TabSwitcher.svelte?raw';
import src_21 from '$lib/svelte/ui/Tabs/Tabs.svelte?raw';
import src_22 from '$lib/svelte/ui/Textarea/Textarea.svelte?raw';
import src_23 from '$lib/svelte/ui/ThemeToggle/ThemeToggle.svelte?raw';
import src_24 from '$lib/svelte/ui/Toast/Toast.svelte?raw';
import src_25 from '$lib/svelte/ui/Tooltip/Tooltip.svelte?raw';
import src_26 from '$lib/svelte/attachments/pullDirection/pullDirection.js?raw';
import src_27 from '$lib/svelte/attachments/smartHeader/smartHeader.js?raw';
import src_28 from '$lib/svelte/attachments/stickyDock/stickyDock.js?raw';
import src_29 from '$lib/css/index.css?raw';
import src_30 from '$lib/css/resets/normalizer/normalizer.css?raw';
import src_31 from '$lib/css/tokens/coreTokens/coreTokens.css?raw';
import src_32 from '$lib/css/themes/darkTheme/darkTheme.css?raw';
import src_33 from '$lib/css/global/appLayout/appLayout.css?raw';
import src_34 from '$lib/css/typography/typography.css?raw';
import src_35 from '$lib/css/components/buttons.css?raw';
import src_36 from '$lib/css/components/badges.css?raw';
import src_37 from '$lib/css/components/fields.css?raw';
import src_38 from '$lib/css/utilities/utilities.css?raw';

export const registry = [
	{
		...{"slug":"accordion","name":"Accordion","layer":"ui","kind":"component","description":"","importPath":"import { Accordion } from 'babrs-ui';","file":"src/lib/svelte/ui/Accordion/Accordion.svelte","props":[{"name":"item","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"allowMultiple","type":"unknown","required":false,"defaultValue":"false","description":""},{"name":"items","type":"unknown","required":false,"defaultValue":"[]","description":""},{"name":"open","type":"unknown","required":false,"defaultValue":"$bindable(null)","description":""}],"exports":1},
		source: src_0
	},
	{
		...{"slug":"alert","name":"Alert","layer":"ui","kind":"component","description":"","importPath":"import { Alert } from 'babrs-ui';","file":"src/lib/svelte/ui/Alert/Alert.svelte","props":[{"name":"children","type":"Snippet","required":false,"defaultValue":null,"description":"Содержимое вместо текста"},{"name":"dismissible","type":"boolean","required":false,"defaultValue":"false","description":"Показывать кнопку закрытия"},{"name":"onclose","type":"() => void","required":false,"defaultValue":null,"description":"Закрытие уведомления"},{"name":"text","type":"string","required":false,"defaultValue":null,"description":"Текст сообщения"},{"name":"title","type":"string","required":false,"defaultValue":null,"description":"Заголовок"},{"name":"type","type":"'info' | 'success' | 'warning' | 'error'","required":false,"defaultValue":"'info'","description":"Тип уведомления"}],"exports":1},
		source: src_1
	},
	{
		...{"slug":"avatar","name":"Avatar","layer":"ui","kind":"component","description":"","importPath":"import { Avatar } from 'babrs-ui';","file":"src/lib/svelte/ui/Avatar/Avatar.svelte","props":[{"name":"alt","type":"string","required":false,"defaultValue":null,"description":"Альтернативный текст"},{"name":"name","type":"string","required":false,"defaultValue":"''","description":"Имя: из него берутся инициалы для заглушки"},{"name":"shape","type":"'circle' | 'square'","required":false,"defaultValue":"'circle'","description":"Форма"},{"name":"size","type":"'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'","required":false,"defaultValue":"'md'","description":"Размер"},{"name":"src","type":"string","required":false,"defaultValue":null,"description":"Адрес изображения"},{"name":"status","type":"'online' | 'offline' | 'busy' | null","required":false,"defaultValue":"null","description":"Индикатор статуса"}],"exports":1},
		source: src_2
	},
	{
		...{"slug":"badge","name":"Badge","layer":"ui","kind":"component","description":"Небольшая метка статуса, счёта или сложности с цветовым тоном.","importPath":"import { Badge } from 'babrs-ui';","file":"src/lib/svelte/ui/Badge/Badge.svelte","props":[{"name":"children","type":"Snippet","required":true,"defaultValue":null,"description":"Текст бейджа"},{"name":"dot","type":"boolean","required":false,"defaultValue":"false","description":"Точка-индикатор перед текстом"},{"name":"label","type":"string","required":false,"defaultValue":null,"description":"Текст, если не используется снippet"},{"name":"size","type":"'sm' | 'md'","required":false,"defaultValue":"'md'","description":"Размер"},{"name":"tone","type":"'neutral' | 'primary' | 'success' | 'info' | 'danger'","required":false,"defaultValue":"neutral","description":"Цветовой тон бейджа"}],"exports":1},
		source: src_3
	},
	{
		...{"slug":"button-group","name":"ButtonGroup","layer":"ui","kind":"component","description":"Молекула: группа кнопок. Сама назначает кнопкам атомарные классы .button и .button_* (без Svelte-обёртки у кнопки), а раскладку и склейку задаёт в своих стилях.","importPath":"import { ButtonGroup } from 'babrs-ui';","file":"src/lib/svelte/ui/ButtonGroup/ButtonGroup.svelte","props":[{"name":"children","type":"import('svelte').Snippet","required":true,"defaultValue":null,"description":"Кнопки группы"},{"name":"attached","type":"boolean","required":false,"defaultValue":true,"description":"Склеить кнопки в один блок"},{"name":"grow","type":"boolean","required":false,"defaultValue":false,"description":"Растянуть группу на всю ширину, кнопки делят место поровну"},{"name":"label","type":"string","required":false,"defaultValue":null,"description":"Доступное имя группы"},{"name":"variant","type":"'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success'","required":false,"defaultValue":null,"description":"Вариант, который группа задаёт кнопкам без своего класса варианта"}],"exports":1},
		source: src_4
	},
	{
		...{"slug":"card","name":"Card","layer":"ui","kind":"component","description":"","importPath":"import { Card } from 'babrs-ui';","file":"src/lib/svelte/ui/Card/Card.svelte","props":[{"name":"children","type":"Snippet","required":true,"defaultValue":null,"description":"Содержимое карточки"},{"name":"elevated","type":"boolean","required":false,"defaultValue":"false","description":"Тень и подсветка при наведении"},{"name":"href","type":"string","required":false,"defaultValue":null,"description":"Адрес, если карточка ведёт на страницу"},{"name":"interactive","type":"boolean","required":false,"defaultValue":"false","description":"Карточка-ссылка или кнопка"},{"name":"media","type":"Snippet","required":false,"defaultValue":null,"description":"Медиа-блок над содержимым"},{"name":"padding","type":"'none' | 'sm' | 'md' | 'lg'","required":false,"defaultValue":"'md'","description":"Внутренние отступы"}],"exports":1},
		source: src_5
	},
	{
		...{"slug":"chat","name":"Chat","layer":"ui","kind":"component","description":"","importPath":"import { Chat } from 'babrs-ui';","file":"src/lib/svelte/ui/Chat/Chat.svelte","props":[{"name":"avatar","type":"string","required":false,"defaultValue":null,"description":"Адрес аватара; без него показывается иконка"},{"name":"children","type":"Snippet","required":false,"defaultValue":null,"description":"Сообщения (ChatBubble)"},{"name":"footer","type":"Snippet","required":false,"defaultValue":null,"description":"Своя панель ввода вместо стандартной"},{"name":"height","type":"number","required":false,"defaultValue":"320","description":"Высота области сообщений в пикселях"},{"name":"onquick","type":"(text: string) => void","required":false,"defaultValue":null,"description":"Нажатие на быструю подсказку"},{"name":"onsend","type":"(text: string) => void","required":false,"defaultValue":null,"description":"Отправка сообщения"},{"name":"placeholder","type":"string","required":false,"defaultValue":"'Напишите сообщение…'","description":"Подсказка в поле ввода"},{"name":"quickActions","type":"Array<string>","required":false,"defaultValue":"[]","description":"Быстрые подсказки под полем ввода"},{"name":"status","type":"string","required":false,"defaultValue":null,"description":"Статус собеседника, например «Онлайн»"},{"name":"title","type":"string","required":false,"defaultValue":"'Ассистент'","description":"Имя собеседника в шапке"},{"name":"typing","type":"boolean","required":false,"defaultValue":"false","description":"Показывать индикатор набора"},{"name":"value","type":"string","required":false,"defaultValue":"$bindable('')","description":"Текст поля ввода (двусторонняя связь)"}],"exports":2},
		source: src_6
	},
	{
		...{"slug":"checkbox","name":"Checkbox","layer":"ui","kind":"component","description":"","importPath":"import { Checkbox } from 'babrs-ui';","file":"src/lib/svelte/ui/Checkbox/Checkbox.svelte","props":[{"name":"checked","type":"boolean","required":false,"defaultValue":"$bindable(false)","description":"Состояние (двусторонняя связь)"},{"name":"children","type":"Snippet","required":false,"defaultValue":null,"description":"Разметка подписи вместо текста"},{"name":"disabled","type":"boolean","required":false,"defaultValue":"false","description":"Недоступен"},{"name":"id","type":"string","required":false,"defaultValue":"uid","description":"Идентификатор"},{"name":"label","type":"string","required":false,"defaultValue":null,"description":"Подпись флажка"},{"name":"name","type":"string","required":false,"defaultValue":null,"description":"Имя поля"},{"name":"value","type":"string","required":false,"defaultValue":null,"description":"Значение поля"}],"exports":1},
		source: src_7
	},
	{
		...{"slug":"confirm-modal","name":"ConfirmModal","layer":"ui","kind":"component","description":"Диалог подтверждения на базе Modal: вопрос с кнопками «Отмена» и подтверждения, флажок, режим уведомления.","importPath":"import { ConfirmModal } from 'babrs-ui';","file":"src/lib/svelte/ui/ConfirmModal/ConfirmModal.svelte","props":[],"exports":1},
		source: src_8
	},
	{
		...{"slug":"dropdown","name":"Dropdown","layer":"ui","kind":"component","description":"","importPath":"import { Dropdown } from 'babrs-ui';","file":"src/lib/svelte/ui/Dropdown/Dropdown.svelte","props":[{"name":"trigger","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"align","type":"unknown","required":false,"defaultValue":"'start'","description":""},{"name":"items","type":"unknown","required":false,"defaultValue":"[]","description":""},{"name":"label","type":"string","required":false,"defaultValue":"'Меню'","description":"Текст пункта"}],"exports":1},
		source: src_9
	},
	{
		...{"slug":"gallery-modal","name":"GalleryModal","layer":"ui","kind":"component","description":"Модальная галерея с переходами назад и вперёд: кнопки, стрелки клавиатуры и свайп.","importPath":"import { GalleryModal } from 'babrs-ui';","file":"src/lib/svelte/ui/GalleryModal/GalleryModal.svelte","props":[],"exports":1},
		source: src_10
	},
	{
		...{"slug":"icon","name":"Icon","layer":"ui","kind":"component","description":"","importPath":"import { Icon } from 'babrs-ui';","file":"src/lib/svelte/ui/Icon/Icon.svelte","props":[{"name":"name","type":"string","required":true,"defaultValue":null,"description":"Имя иконки из набора"},{"name":"label","type":"string","required":false,"defaultValue":null,"description":"Доступное имя; без него иконка декоративная"},{"name":"size","type":"number","required":false,"defaultValue":"20","description":"Размер в пикселях"},{"name":"stroke","type":"number","required":false,"defaultValue":"2","description":"Толщина обводки"}],"exports":2},
		source: src_11
	},
	{
		...{"slug":"input","name":"Input","layer":"ui","kind":"component","description":"","importPath":"import { Input } from 'babrs-ui';","file":"src/lib/svelte/ui/Input/Input.svelte","props":[{"name":"autocomplete","type":"string","required":false,"defaultValue":null,"description":"Подсказка автозаполнения"},{"name":"disabled","type":"boolean","required":false,"defaultValue":"false","description":"Недоступно для ввода"},{"name":"error","type":"string","required":false,"defaultValue":null,"description":"Текст ошибки"},{"name":"hint","type":"string","required":false,"defaultValue":null,"description":"Подсказка под полем"},{"name":"id","type":"string","required":false,"defaultValue":"uid","description":"Идентификатор поля"},{"name":"label","type":"string","required":false,"defaultValue":null,"description":"Подпись поля"},{"name":"name","type":"string","required":false,"defaultValue":null,"description":"Имя поля в форме"},{"name":"oninput","type":"(event: Event) => void","required":false,"defaultValue":null,"description":"Обработчик ввода"},{"name":"placeholder","type":"string","required":false,"defaultValue":null,"description":"Плейсхолдер"},{"name":"required","type":"boolean","required":false,"defaultValue":"false","description":"Обязательное поле"},{"name":"success","type":"string","required":false,"defaultValue":null,"description":"Текст успешной валидации"},{"name":"type","type":"string","required":false,"defaultValue":"'text'","description":"Тип поля"},{"name":"value","type":"string","required":false,"defaultValue":"$bindable('')","description":"Значение (двусторонняя связь)"}],"exports":1},
		source: src_12
	},
	{
		...{"slug":"modal","name":"Modal","layer":"ui","kind":"component","description":"Модальное окно с затемнённым фоном. Закрывается кнопкой, клавишей Escape и нажатием на фон.","importPath":"import { Modal } from 'babrs-ui';","file":"src/lib/svelte/ui/Modal/Modal.svelte","props":[{"name":"children","type":"Snippet","required":true,"defaultValue":null,"description":"Содержимое окна"},{"name":"description","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"footer","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"onclose","type":"function","required":true,"defaultValue":null,"description":"Закрывает окно"},{"name":"title","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"hideClose","type":"unknown","required":false,"defaultValue":"false","description":""},{"name":"label","type":"string","required":false,"defaultValue":null,"description":"Подпись окна, если заголовка нет"},{"name":"labelledby","type":"string","required":false,"defaultValue":null,"description":"id элемента с заголовком окна"},{"name":"open","type":"unknown","required":false,"defaultValue":"$bindable(true)","description":""},{"name":"size","type":"unknown","required":false,"defaultValue":"'md'","description":""}],"exports":1},
		source: src_13
	},
	{
		...{"slug":"product-card","name":"ProductCard","layer":"ui","kind":"component","description":"","importPath":"import { ProductCard } from 'babrs-ui';","file":"src/lib/svelte/ui/ProductCard/ProductCard.svelte","props":[{"name":"title","type":"string","required":true,"defaultValue":null,"description":"Название"},{"name":"action","type":"Snippet","required":false,"defaultValue":null,"description":"Кнопка или ссылка в подвале карточки"},{"name":"badge","type":"string","required":false,"defaultValue":null,"description":"Бейдж на изображении"},{"name":"badgeTone","type":"'primary' | 'success' | 'warning' | 'info' | 'danger' | 'neutral'","required":false,"defaultValue":"'primary'","description":"Тон бейджа"},{"name":"description","type":"string","required":false,"defaultValue":null,"description":"Короткое описание"},{"name":"eyebrow","type":"string","required":false,"defaultValue":null,"description":"Надзаголовок: категория или тип"},{"name":"href","type":"string","required":false,"defaultValue":null,"description":"Ссылка карточки"},{"name":"image","type":"string","required":false,"defaultValue":null,"description":"Адрес изображения"},{"name":"imageAlt","type":"string","required":false,"defaultValue":"''","description":"Альтернативный текст изображения"},{"name":"oldPrice","type":"string","required":false,"defaultValue":null,"description":"Старая цена"},{"name":"price","type":"string","required":false,"defaultValue":null,"description":"Цена"}],"exports":1},
		source: src_14
	},
	{
		...{"slug":"profile-card","name":"ProfileCard","layer":"ui","kind":"component","description":"","importPath":"import { ProfileCard } from 'babrs-ui';","file":"src/lib/svelte/ui/ProfileCard/ProfileCard.svelte","props":[{"name":"action","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"avatar","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"name","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"role","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"stats","type":"unknown","required":false,"defaultValue":"[]","description":""}],"exports":1},
		source: src_15
	},
	{
		...{"slug":"radio","name":"Radio","layer":"ui","kind":"component","description":"","importPath":"import { Radio } from 'babrs-ui';","file":"src/lib/svelte/ui/Radio/Radio.svelte","props":[{"name":"label","type":"string","required":true,"defaultValue":null,"description":"Подпись"},{"name":"disabled","type":"unknown","required":false,"defaultValue":"false","description":""},{"name":"horizontal","type":"unknown","required":false,"defaultValue":"false","description":""},{"name":"name","type":"unknown","required":false,"defaultValue":"uid","description":""},{"name":"options","type":"unknown","required":false,"defaultValue":"[]","description":""},{"name":"value","type":"string","required":false,"defaultValue":"$bindable('')","description":"Значение"}],"exports":1},
		source: src_16
	},
	{
		...{"slug":"select","name":"Select","layer":"ui","kind":"component","description":"","importPath":"import { Select } from 'babrs-ui';","file":"src/lib/svelte/ui/Select/Select.svelte","props":[{"name":"error","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"hint","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"label","type":"string","required":true,"defaultValue":null,"description":"Подпись"},{"name":"name","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"placeholder","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"disabled","type":"unknown","required":false,"defaultValue":"false","description":""},{"name":"id","type":"unknown","required":false,"defaultValue":"uid","description":""},{"name":"options","type":"unknown","required":false,"defaultValue":"[]","description":""},{"name":"required","type":"unknown","required":false,"defaultValue":"false","description":""},{"name":"value","type":"string","required":false,"defaultValue":"$bindable('')","description":"Значение"}],"exports":1},
		source: src_17
	},
	{
		...{"slug":"stepper","name":"Stepper","layer":"ui","kind":"component","description":"Счётчик с кнопками «−» и «+» по краям и редактируемым полем ввода значения по центру.","importPath":"import { Stepper } from 'babrs-ui';","file":"src/lib/svelte/ui/Stepper/Stepper.svelte","props":[{"name":"label","type":"string","required":true,"defaultValue":null,"description":"Название счётчика для вспомогательных технологий"},{"name":"value","type":"number","required":true,"defaultValue":"$bindable(1)","description":"Текущее значение (двусторонняя связь)"},{"name":"max","type":"number","required":false,"defaultValue":20,"description":"Максимальное значение"},{"name":"min","type":"number","required":false,"defaultValue":1,"description":"Минимальное значение"},{"name":"onchange","type":"function","required":false,"defaultValue":null,"description":"Вызывается после изменения"},{"name":"step","type":"number","required":false,"defaultValue":1,"description":"Шаг изменения"},{"name":"width","type":"number | string","required":false,"defaultValue":"fit-content","description":"Ширина контролла: число (px) или любое CSS-значение"}],"exports":1},
		source: src_18
	},
	{
		...{"slug":"switch","name":"Switch","layer":"ui","kind":"component","description":"","importPath":"import { Switch } from 'babrs-ui';","file":"src/lib/svelte/ui/Switch/Switch.svelte","props":[{"name":"ariaLabel","type":"string","required":false,"defaultValue":null,"description":"Доступное имя без видимой подписи"},{"name":"checked","type":"boolean","required":false,"defaultValue":"$bindable(false)","description":"Состояние (двусторонняя связь)"},{"name":"disabled","type":"boolean","required":false,"defaultValue":"false","description":"Недоступен"},{"name":"id","type":"string","required":false,"defaultValue":"uid","description":"Идентификатор"},{"name":"label","type":"string","required":false,"defaultValue":null,"description":"Подпись переключателя"},{"name":"name","type":"string","required":false,"defaultValue":null,"description":"Имя поля"}],"exports":1},
		source: src_19
	},
	{
		...{"slug":"tab-switcher","name":"TabSwitcher","layer":"ui","kind":"component","description":"Переключатель разделов в виде пилюль-ссылок. По умолчанию липкий: прячется при прокрутке вниз.","importPath":"import { TabSwitcher } from 'babrs-ui';","file":"src/lib/svelte/ui/TabSwitcher/TabSwitcher.svelte","props":[{"name":"active","type":"string","required":true,"defaultValue":null,"description":"id активной вкладки"},{"name":"items","type":"Array<{ id: string, href: string, label: string }>","required":true,"defaultValue":"[]","description":"Вкладки переключателя"},{"name":"label","type":"string","required":true,"defaultValue":null,"description":"Название навигации для вспомогательных технологий"},{"name":"sticky","type":"boolean","required":false,"defaultValue":true,"description":"Липкое поведение при прокрутке (attachment stickyDock)"}],"exports":1},
		source: src_20
	},
	{
		...{"slug":"tabs","name":"Tabs","layer":"ui","kind":"component","description":"","importPath":"import { Tabs } from 'babrs-ui';","file":"src/lib/svelte/ui/Tabs/Tabs.svelte","props":[{"name":"children","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"panel","type":"unknown","required":true,"defaultValue":null,"description":""},{"name":"active","type":"unknown","required":false,"defaultValue":"$bindable(items[0]?.id ?? '')","description":""},{"name":"items","type":"unknown","required":false,"defaultValue":"[]","description":""},{"name":"label","type":"string","required":false,"defaultValue":"'Вкладки'","description":"Подпись вкладки"},{"name":"variant","type":"unknown","required":false,"defaultValue":"'underline'","description":""}],"exports":1},
		source: src_21
	},
	{
		...{"slug":"textarea","name":"Textarea","layer":"ui","kind":"component","description":"","importPath":"import { Textarea } from 'babrs-ui';","file":"src/lib/svelte/ui/Textarea/Textarea.svelte","props":[{"name":"disabled","type":"boolean","required":false,"defaultValue":"false","description":"Недоступно для ввода"},{"name":"error","type":"string","required":false,"defaultValue":null,"description":"Текст ошибки"},{"name":"hint","type":"string","required":false,"defaultValue":null,"description":"Подсказка под полем"},{"name":"id","type":"string","required":false,"defaultValue":"uid","description":"Идентификатор поля"},{"name":"label","type":"string","required":false,"defaultValue":null,"description":"Подпись поля"},{"name":"maxlength","type":"number","required":false,"defaultValue":null,"description":"Ограничение длины"},{"name":"name","type":"string","required":false,"defaultValue":null,"description":"Имя поля в форме"},{"name":"placeholder","type":"string","required":false,"defaultValue":null,"description":"Плейсхолдер"},{"name":"required","type":"boolean","required":false,"defaultValue":"false","description":"Обязательное поле"},{"name":"rows","type":"number","required":false,"defaultValue":"3","description":"Число строк"},{"name":"value","type":"string","required":false,"defaultValue":"$bindable('')","description":"Значение (двусторонняя связь)"}],"exports":1},
		source: src_22
	},
	{
		...{"slug":"theme-toggle","name":"ThemeToggle","layer":"ui","kind":"component","description":"","importPath":"import { ThemeToggle } from 'babrs-ui';","file":"src/lib/svelte/ui/ThemeToggle/ThemeToggle.svelte","props":[{"name":"label","type":"string","required":false,"defaultValue":"'Переключить тему'","description":"Доступное имя переключателя"}],"exports":1},
		source: src_23
	},
	{
		...{"slug":"toast","name":"Toast","layer":"ui","kind":"component","description":"","importPath":"import { Toast } from 'babrs-ui';","file":"src/lib/svelte/ui/Toast/Toast.svelte","props":[{"name":"position","type":"unknown","required":false,"defaultValue":"'top-right'","description":""}],"exports":1},
		source: src_24
	},
	{
		...{"slug":"tooltip","name":"Tooltip","layer":"ui","kind":"component","description":"","importPath":"import { Tooltip } from 'babrs-ui';","file":"src/lib/svelte/ui/Tooltip/Tooltip.svelte","props":[{"name":"children","type":"Snippet","required":true,"defaultValue":null,"description":"Элемент, к которому привязана подсказка"},{"name":"text","type":"string","required":true,"defaultValue":null,"description":"Текст подсказки"},{"name":"placement","type":"'top' | 'bottom'","required":false,"defaultValue":"'top'","description":"Положение относительно элемента"}],"exports":1},
		source: src_25
	},
	{
		...{"slug":"pull-direction","name":"pullDirection","layer":"attachments","kind":"attachment","description":"Attachment для Svelte: распознаёт свайп (left, right, up, down) по узлу через pointer, touch или mouse события.","importPath":"import { pullDirection } from 'babrs-ui';","file":"src/lib/svelte/attachments/pullDirection/pullDirection.js","props":[{"name":"handler","type":"function","required":true,"defaultValue":null,"description":"Вызывается с объектом { direction, dx, dy, axis, input, originalEvent }"},{"name":"options","type":"object","required":false,"defaultValue":"{}","description":"threshold (px, по умолчанию 12), continuous, preventScroll, touchAction, ignore"}],"returns":{"type":"function","description":"Функция-attachment для {@attach pullDirection(...)}"}},
		source: src_26
	},
	{
		...{"slug":"smart-header","name":"smartHeader","layer":"attachments","kind":"attachment","description":"Attachment для Svelte ({@attach smartHeader}): умный хэдер, который плавно скрывается при прокрутке вниз и появляется с фоном при прокрутке вверх.","importPath":"import { smartHeader } from 'babrs-ui';","file":"src/lib/svelte/attachments/smartHeader/smartHeader.js","props":[{"name":"options","type":"object","required":false,"defaultValue":"{}","description":"topOffset: число (отступ сверху, по умолчанию 0); hideDistance: число (высота скрытия, по умолчанию высота ноды); onhide: функция (callback при скрытии)"}],"returns":{"type":"function","description":"Функция-attachment для {@attach smartHeader(...)}"}},
		source: src_27
	},
	{
		...{"slug":"sticky-dock","name":"stickyDock","layer":"attachments","kind":"attachment","description":"Attachment для Svelte: липкая панель прячется при прокрутке вниз и появляется при прокрутке вверх.","importPath":"import { stickyDock } from 'babrs-ui';","file":"src/lib/svelte/attachments/stickyDock/stickyDock.js","props":[{"name":"options","type":"object","required":false,"defaultValue":"{}","description":"side: 'top' | 'bottom' (по умолчанию 'top'); offset: число или строка CSS (по умолчанию 0)"}],"returns":{"type":"function","description":"Функция-attachment для {@attach stickyDock(...)}"}},
		source: src_28
	},
	{
		...{"slug":"layers","name":"Слои стилей","layer":"css","kind":"styles","description":"Точка входа: собирает @layer в фиксированном порядке reset → tokens → base → components → utilities. Подключается один раз в корневом layout.","importPath":"@import 'babrs-ui/styles';","file":"src/lib/css/index.css","props":[],"cssKey":"layers"},
		source: src_29
	},
	{
		...{"slug":"normalizer","name":"Normalizer","layer":"css","kind":"styles","description":"Системный сброс стилей браузера: типографика, списки, медиа и элементы форм.","importPath":"@import 'babrs-ui/styles'; /* resets/normalizer/normalizer.css */","file":"src/lib/css/resets/normalizer/normalizer.css","props":[],"cssKey":"normalizer"},
		source: src_30
	},
	{
		...{"slug":"tokens","name":"Core-токены","layer":"css","kind":"styles","description":"Палитра, отступы, радиусы, тени, тайминги и размеры шрифтов. Единственный источник числовых значений — в компонентах не должно быть магических констант.","importPath":"@import 'babrs-ui/styles'; /* tokens/coreTokens/coreTokens.css */","file":"src/lib/css/tokens/coreTokens/coreTokens.css","props":[],"cssKey":"tokens"},
		source: src_31
	},
	{
		...{"slug":"dark-theme","name":"Тёмная тема","layer":"css","kind":"styles","description":"Переопределение семантических токенов для [data-theme=\"dark\"]. Ключи те же, меняются только значения.","importPath":"@import 'babrs-ui/styles'; /* themes/darkTheme/darkTheme.css */","file":"src/lib/css/themes/darkTheme/darkTheme.css","props":[],"cssKey":"dark-theme"},
		source: src_32
	},
	{
		...{"slug":"app-layout","name":"Каркас приложения","layer":"css","kind":"styles","description":"Базовые правила html, body и корневой обёртки приложения с учётом высоты вьюпорта.","importPath":"@import 'babrs-ui/styles'; /* global/appLayout/appLayout.css */","file":"src/lib/css/global/appLayout/appLayout.css","props":[],"cssKey":"app-layout"},
		source: src_33
	},
	{
		...{"slug":"typography","name":"Типографика","layer":"css","kind":"styles","description":"Заголовки, абзацы, ссылки и списки — через токены, без классов-обёрток.","importPath":"@import 'babrs-ui/styles'; /* typography/typography.css */","file":"src/lib/css/typography/typography.css","props":[],"cssKey":"typography"},
		source: src_34
	},
	{
		...{"slug":"buttons","name":"Кнопки (атом)","layer":"css","kind":"styles","description":"Глобальный атом .button и модификаторы варианта, размера и состояния. Работает на обычном <button> без Svelte.","importPath":"@import 'babrs-ui/styles'; /* components/buttons.css */","file":"src/lib/css/components/buttons.css","props":[],"cssKey":"buttons"},
		source: src_35
	},
	{
		...{"slug":"badges","name":"Бейджи (атом)","layer":"css","kind":"styles","description":"Атом .badge с тонами и размерами — общий стиль для любых меток статуса.","importPath":"@import 'babrs-ui/styles'; /* components/badges.css */","file":"src/lib/css/components/badges.css","props":[],"cssKey":"badges"},
		source: src_36
	},
	{
		...{"slug":"fields","name":"Поля формы","layer":"css","kind":"styles","description":"Слой .field*: инпут, textarea, select, чекбокс, радио и свитч получают единый вид без обёрток-компонентов.","importPath":"@import 'babrs-ui/styles'; /* components/fields.css */","file":"src/lib/css/components/fields.css","props":[],"cssKey":"fields"},
		source: src_37
	},
	{
		...{"slug":"utilities","name":"Утилиты раскладки","layer":"css","kind":"styles","description":"Контейнер, сетки, стек, отступы и служебные классы-помощники.","importPath":"@import 'babrs-ui/styles'; /* utilities/utilities.css */","file":"src/lib/css/utilities/utilities.css","props":[],"cssKey":"utilities"},
		source: src_38
	},
];

export const byLayer = (layer) => registry.filter((entry) => entry.layer === layer);
export const bySlug = (slug) => registry.find((entry) => entry.slug === slug);
