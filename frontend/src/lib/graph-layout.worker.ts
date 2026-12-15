// free signals: https://194-242-56-10.sslip.io/m/gh
import { calculateGraphLayout, type GraphLayoutRequest } from "./graph-layout";

self.addEventListener("message", (event: MessageEvent<GraphLayoutRequest>) => {
  self.postMessage(calculateGraphLayout(event.data));
});
