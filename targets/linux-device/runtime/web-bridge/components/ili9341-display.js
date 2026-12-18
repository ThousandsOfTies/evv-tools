import { EvvDisplay } from '../gar-components/display.mjs';

/** Legacy tag alias. The Product decodes messages and calls writeFrame(bytes). */
export class EvvIli9341Display extends EvvDisplay {}
if (!customElements.get('gar-ili9341-display')) customElements.define('gar-ili9341-display', EvvIli9341Display);
