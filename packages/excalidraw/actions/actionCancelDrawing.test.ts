import { actionCancelDrawing } from "./actionCancelDrawing";
import { KEYS } from "@excalidraw/common";
import { newElement } from "@excalidraw/element";
import { getDefaultAppState } from "../appState";

describe("actionCancelDrawing", () => {
  it("should cancel drawing when Esc is pressed", () => {
    // 创建一个新元素
    const newElementObj = newElement("rectangle", { x: 0, y: 0 }, { x: 100, y: 100 });
    
    // 模拟appState
    const appState = {
      ...getDefaultAppState(),
      newElement: newElementObj,
    };
    
    // 模拟elements数组
    const elements = [newElementObj];
    
    // 测试keyTest方法
    const keyTestResult = actionCancelDrawing.keyTest!(
      { key: KEYS.ESCAPE } as KeyboardEvent,
      appState
    );
    expect(keyTestResult).toBe(true);
    
    // 测试perform方法
    const result = actionCancelDrawing.perform(elements, appState, null, {} as any);
    
    // 验证结果
    expect(result.elements).toHaveLength(0); // 元素被移除
    expect(result.appState.newElement).toBe(null); // newElement被重置
    expect(result.captureUpdate).toBe(0); // 不记录到历史
  });
  
  it("should cancel selection when Esc is pressed", () => {
    // 创建一个选择元素
    const selectionElement = {
      id: "selection",
      type: "selection",
      x: 0,
      y: 0,
      width: 100,
      height: 100,
    } as any;
    
    // 模拟appState
    const appState = {
      ...getDefaultAppState(),
      selectionElement,
    };
    
    // 模拟elements数组
    const elements = [selectionElement];
    
    // 测试keyTest方法
    const keyTestResult = actionCancelDrawing.keyTest!(
      { key: KEYS.ESCAPE } as KeyboardEvent,
      appState
    );
    expect(keyTestResult).toBe(true);
    
    // 测试perform方法
    const result = actionCancelDrawing.perform(elements, appState, null, {} as any);
    
    // 验证结果
    expect(result.elements).toHaveLength(0); // 元素被移除
    expect(result.appState.selectionElement).toBe(null); // selectionElement被重置
    expect(result.captureUpdate).toBe(0); // 不记录到历史
  });
  
  it("should not trigger when no newElement or selectionElement", () => {
    // 模拟appState
    const appState = {
      ...getDefaultAppState(),
      newElement: null,
      selectionElement: null,
    };
    
    // 测试keyTest方法
    const keyTestResult = actionCancelDrawing.keyTest!(
      { key: KEYS.ESCAPE } as KeyboardEvent,
      appState
    );
    expect(keyTestResult).toBe(false);
  });
  
  it("should not affect existing elements", () => {
    // 创建一个新元素和一个已存在的元素
    const existingElement = newElement("rectangle", { x: 0, y: 0 }, { x: 50, y: 50 });
    const newElementObj = newElement("rectangle", { x: 100, y: 100 }, { x: 200, y: 200 });
    
    // 模拟appState
    const appState = {
      ...getDefaultAppState(),
      newElement: newElementObj,
    };
    
    // 模拟elements数组
    const elements = [existingElement, newElementObj];
    
    // 测试perform方法
    const result = actionCancelDrawing.perform(elements, appState, null, {} as any);
    
    // 验证结果
    expect(result.elements).toHaveLength(1); // 只有已存在的元素保留
    expect(result.elements[0].id).toBe(existingElement.id); // 保留的是已存在的元素
    expect(result.appState.newElement).toBe(null); // newElement被重置
  });
});
