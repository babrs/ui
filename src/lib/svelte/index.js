/**
 * Svelte-слой целиком: компоненты и аттачи одним импортом.
 *
 * `import { Modal, outsideClick } from 'babrs-ui/svelte';`
 * Если нужны только компоненты — `babrs-ui/ui`, только аттачи — `babrs-ui/attachments`.
 */

export * from './ui/index.js';
export * from './attachments/index.js';
