import DagWidget from "./DagWidget.svelte";
import { mount, unmount } from "svelte";
import type { GraphBindings } from "./types";

interface RenderContext {
  model: GraphBindings;
  el: HTMLElement;
}

export default {
  render({ model, el }: RenderContext) {
    const widget = mount(DagWidget, { target: el, props: { bindings: model } });
    return () => unmount(widget);
  },
};
