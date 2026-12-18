import { EvvConnectionStatus } from '../gar-components/connection-status.mjs';

/** Legacy tag alias. The Product injects its connection through source. */
export class EvvBridgeStatus extends EvvConnectionStatus {}
if (!customElements.get('gar-bridge-status')) customElements.define('gar-bridge-status', EvvBridgeStatus);
