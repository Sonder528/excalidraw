import { KEYS } from "@excalidraw/common";
import { CaptureUpdateAction } from "@excalidraw/element";

import { register } from "./register";

export const actionCancelDrawing = register({
  name: "cancelDrawing",
  label: "",
  trackEvent: false,
  perform: (elements, appState, _, app) => {
    let newElements = elements;

    if (appState.newElement) {
      newElements = newElements.filter(
        (el) => el.id !== appState.newElement!.id,
      );
    }

    if (appState.selectionElement) {
      newElements = newElements.filter(
        (el) => el.id !== appState.selectionElement!.id,
      );
    }

    return {
      elements: newElements,
      appState: {
        ...appState,
        cursorButton: "up",
        activeEmbeddable: null,
        newElement: null,
        selectionElement: null,
        multiElement: null,
        editingTextElement: null,
        startBoundElement: null,
        suggestedBinding: null,
        selectedLinearElement: null,
      },
      captureUpdate: CaptureUpdateAction.NEVER,
    };
  },
  keyTest: (event, appState) => {
    if (event.key !== KEYS.ESCAPE) {
      return false;
    }

    if (
      appState.selectedLinearElement?.isEditing ||
      appState.multiElement !== null
    ) {
      return false;
    }

    return appState.newElement !== null || appState.selectionElement !== null;
  },
});
