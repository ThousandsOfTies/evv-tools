import { EvvRotary } from '../gar-components/rotary.mjs';

/** Legacy tag alias. The Product handles gar-rotary-input and sets value. */
export class EvvRotaryControl extends EvvRotary {}
if (!customElements.get('gar-rotary-control')) customElements.define('gar-rotary-control', EvvRotaryControl);
