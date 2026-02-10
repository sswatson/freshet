import DagWidget from "./DagWidget.svelte";
import { mount, unmount } from "svelte";

export default {
  render({ model, el }) {
    const widget = mount(DagWidget, { target: el, props: { bindings: model } });
    return () => unmount(widget);
  },
};
