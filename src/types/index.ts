/*
 * @Description: 拖拽系统类型定义
 * @Author: Crish <chencrish07@gmail.com>
 * @Date: 2026-01-28 11:03:06
 * @LastEditors: Crish <chencrish07@gmail.com>
 * @LastEditTime: 2026-01-28 16:55:00
 */

/**
 * 坐标点
 * @public
 * @description 表示二维空间中的位置坐标
 * @example
 * ```typescript
 * const point: Point = { x: 100, y: 200 };
 * ```
 */
export interface Point {
  /** X 轴坐标值（单位：像素） */
  x: number;
  /** Y 轴坐标值（单位：像素） */
  y: number;
}

/**
 * 矩形区域
 * @public
 * @description 表示二维空间中的矩形区域，包含位置和尺寸信息
 * @example
 * ```typescript
 * const rect: Rect = { x: 0, y: 0, width: 100, height: 50 };
 * ```
 */
export interface Rect {
  /** 矩形左上角 X 轴坐标（单位：像素） */
  x: number;
  /** 矩形左上角 Y 轴坐标（单位：像素） */
  y: number;
  /** 矩形宽度（单位：像素） */
  width: number;
  /** 矩形高度（单位：像素） */
  height: number;
}

/**
 * 拖拽数据
 * @public
 * @description 封装拖拽过程中传递的数据信息
 * @example
 * ```typescript
 * const dragData: DragData = {
 *   type: 'button',
 *   nodeId: 'node-123',
 *   data: { label: '按钮组件' }
 * };
 * ```
 */
export interface DragData {
  /** 拖拽的组件类型标识（如：'button', 'input', 'div' 等） */
  type: string;
  /** 拖拽的组件唯一标识符（画布内拖拽时使用） */
  nodeId?: string;
  /** 拖拽携带的自定义数据（可选） */
  data?: any;
}

/**
 * 放置目标信息
 * @public
 * @description 描述拖拽元素可以放置的目标位置信息
 * @example
 * ```typescript
 * const target: DropTarget = {
 *   containerId: 'container-1',
 *   index: 2,
 *   canDrop: true
 * };
 * ```
 */
export interface DropTarget {
  /** 目标容器的唯一标识符 */
  containerId: string;
  /** 在目标容器中的插入位置索引（0 表示首位） */
  index: number;
  /** 当前是否允许放置（基于拖拽规则判断） */
  canDrop: boolean;
}

/**
 * 拖拽源信息
 * @public
 * @description 描述拖拽操作的源头信息，区分物料面板拖拽和画布内拖拽
 * @example
 * ```typescript
 * // 从物料面板拖拽
 * const materialSource: DragSource = {
 *   type: 'material',
 *   componentType: 'button'
 * };
 *
 * // 画布内拖拽
 * const canvasSource: DragSource = {
 *   type: 'canvas',
 *   componentType: 'div',
 *   originalIndex: 1,
 *   parentId: 'container-1',
 *   originalPosition: { x: 100, y: 200 }
 * };
 * ```
 */
export interface DragSource {
  /** 拖拽源类型：'material' 表示从物料面板拖拽，'canvas' 表示画布内拖拽 */
  type: 'material' | 'canvas';
  /** 组件类型标识 */
  componentType: string;
  /** 原始位置索引（仅画布内拖拽时有效） */
  originalIndex?: number;
  /** 父容器标识符（仅画布内拖拽时有效） */
  parentId?: string;
  /** 原始位置坐标（仅画布内拖拽时有效） */
  originalPosition?: Point;
}

/**
 * 吸附信息
 * @public
 * @description 描述拖拽元素的吸附行为信息
 * @example
 * ```typescript
 * const snapInfo: SnapInfo = {
 *   axis: 'x',
 *   offsetX: 5,
 *   type: 'edge',
 *   guidelineX: 100
 * };
 * ```
 */
export interface SnapInfo {
  /** 吸附轴向：'x' 水平吸附，'y' 垂直吸附，'both' 双向吸附 */
  axis: 'x' | 'y' | 'both';
  /** X 轴偏移量（单位：像素） */
  offsetX?: number;
  /** Y 轴偏移量（单位：像素） */
  offsetY?: number;
  /** 吸附类型：'edge' 边缘吸附，'center' 中心吸附，'grid' 网格吸附，'spacing' 间距吸附 */
  type: 'edge' | 'center' | 'grid' | 'spacing';
  /** X 轴辅助线位置（单位：像素） */
  guidelineX?: number;
  /** Y 轴辅助线位置（单位：像素） */
  guidelineY?: number;
}

/**
 * 辅助线
 * @public
 * @description 描述拖拽过程中显示的对齐辅助线信息
 * @example
 * ```typescript
 * const guideline: Guideline = {
 *   id: 'guide-1',
 *   type: 'horizontal',
 *   position: 200,
 *   color: '#1890ff',
 *   showDistance: true,
 *   distance: 10
 * };
 * ```
 */
export interface Guideline {
  /** 辅助线唯一标识符 */
  id: string;
  /** 辅助线类型：'horizontal' 水平线，'vertical' 垂直线 */
  type: 'horizontal' | 'vertical';
  /** 辅助线位置坐标（单位：像素） */
  position: number;
  /** 辅助线颜色（CSS 颜色值，默认为主题色） */
  color?: string;
  /** 是否显示距离标注 */
  showDistance?: boolean;
  /** 距离值（单位：像素，配合 showDistance 使用） */
  distance?: number;
}

/**
 * 吸附结果
 * @public
 * @description 描述吸附计算后的最终结果，包含吸附后的坐标和辅助线信息
 * @example
 * ```typescript
 * const snapResult: SnapResult = {
 *   x: 100,
 *   y: 200,
 *   snappedX: true,
 *   snappedY: false,
 *   guidelineX: 100,
 *   snapType: 'edge',
 *   snapDistance: 5,
 *   guidelines: [...]
 * };
 * ```
 */
export interface SnapResult {
  /** 吸附后的 X 轴坐标（单位：像素） */
  x: number;
  /** 吸附后的 Y 轴坐标（单位：像素） */
  y: number;
  /** X 轴是否发生了吸附 */
  snappedX: boolean;
  /** Y 轴是否发生了吸附 */
  snappedY: boolean;
  /** X 轴辅助线位置（单位：像素） */
  guidelineX?: number;
  /** Y 轴辅助线位置（单位：像素） */
  guidelineY?: number;
  /** 吸附类型 */
  snapType?: 'edge' | 'center' | 'grid' | 'spacing';
  /** 吸附距离（单位：像素） */
  snapDistance?: number;
  /** 生成的辅助线列表 */
  guidelines?: Guideline[];
}

/**
 * 吸附目标类型
 * @public
 * @description 定义可用的吸附目标类型
 */
export type SnapTargetType = 'edge' | 'center' | 'grid' | 'component';

/**
 * 吸附配置
 * @public
 * @description 配置吸附功能的行为参数
 * @example
 * ```typescript
 * const snapConfig: SnapConfig = {
 *   enabled: true,
 *   threshold: 5,
 *   targets: ['edge', 'center', 'grid'],
 *   gridSize: 10,
 *   showGuidelines: true,
 *   guidelineColor: '#1890ff'
 * };
 * ```
 */
export interface SnapConfig {
  /** 是否启用吸附功能 */
  enabled: boolean;
  /** 吸附距离阈值，当拖拽元素距离目标小于此值时触发吸附（单位：像素） */
  threshold: number;
  /** 启用的吸附目标类型列表 */
  targets: SnapTargetType[];
  /** 网格大小，用于网格吸附（单位：像素） */
  gridSize?: number;
  /** 是否显示辅助线 */
  showGuidelines: boolean;
  /** 辅助线颜色（CSS 颜色值） */
  guidelineColor?: string;
}

/**
 * 拖拽状态接口
 * @public
 * @description 全局拖拽状态管理接口，使用 Zustand 进行状态管理
 * @example
 * ```typescript
 * import { create } from 'zustand';
 *
 * const useDragStore = create<DragState>((set) => ({
 *   activeId: null,
 *   dragSource: null,
 *   dragData: null,
 *   overId: null,
 *   previewPosition: null,
 *   snapInfo: null,
 *   guidelines: [],
 *   isDragging: false,
 *
 *   setActiveId: (id) => set({ activeId: id }),
 *   startDrag: (id, source, data) => set({
 *     activeId: id,
 *     dragSource: source,
 *     dragData: data,
 *     isDragging: true
 *   }),
 *   endDrag: () => set({
 *     activeId: null,
 *     dragSource: null,
 *     dragData: null,
 *     overId: null,
 *     previewPosition: null,
 *     snapInfo: null,
 *     guidelines: [],
 *     isDragging: false
 *   }),
 *   // ... 其他方法实现
 * }));
 * ```
 */
export interface DragState {
  // ==================== 状态属性 ====================

  /** 当前激活的拖拽元素唯一标识符 */
  activeId: string | null;

  /** 拖拽源信息（包含拖拽类型、组件类型等） */
  dragSource: DragSource | null;

  /** 当前拖拽携带的数据 */
  dragData: DragData | null;

  /** 当前悬停的放置目标标识符 */
  overId: string | null;

  /** 拖拽预览元素的位置坐标 */
  previewPosition: Point | null;

  /** 当前吸附信息（包含吸附类型、偏移量等） */
  snapInfo: SnapInfo | null;

  /** 当前显示的辅助线列表 */
  guidelines: Guideline[];

  /** 是否正在拖拽 */
  isDragging: boolean;

  // ==================== 状态操作方法 ====================

  /**
   * 设置激活的拖拽元素标识符
   * @param id - 拖拽元素的唯一标识符，传入 null 表示清除激活状态
   */
  setActiveId: (id: string | null) => void;

  /**
   * 设置拖拽源信息
   * @param source - 拖拽源信息对象，传入 null 表示清除
   */
  setDragSource: (source: DragSource | null) => void;

  /**
   * 设置拖拽数据
   * @param data - 拖拽数据对象，传入 null 表示清除
   */
  setDragData: (data: DragData | null) => void;

  /**
   * 设置悬停目标标识符
   * @param id - 悬停目标的唯一标识符，传入 null 表示清除悬停状态
   */
  setOverId: (id: string | null) => void;

  /**
   * 更新拖拽预览元素的位置
   * @param position - 预览位置坐标，传入 null 表示隐藏预览
   */
  updatePreviewPosition: (position: Point | null) => void;

  /**
   * 设置吸附信息
   * @param info - 吸附信息对象，传入 null 表示清除吸附状态
   */
  setSnapInfo: (info: SnapInfo | null) => void;

  /**
   * 设置辅助线列表（会覆盖现有辅助线）
   * @param guidelines - 辅助线数组
   */
  setGuidelines: (guidelines: Guideline[]) => void;

  /**
   * 添加一条辅助线
   * @param guideline - 要添加的辅助线对象
   */
  addGuideline: (guideline: Guideline) => void;

  /**
   * 移除指定的辅助线
   * @param id - 要移除的辅助线标识符
   */
  removeGuideline: (id: string) => void;

  /**
   * 清空所有辅助线
   */
  clearGuidelines: () => void;

  /**
   * 开始拖拽操作
   * @param id - 拖拽元素的唯一标识符
   * @param source - 拖拽源信息
   * @param data - 拖拽数据
   */
  startDrag: (id: string, source: DragSource, data: DragData) => void;

  /**
   * 结束拖拽操作，清除所有拖拽相关状态
   */
  endDrag: () => void;

  /**
   * 重置所有状态到初始值
   */
  reset: () => void;
}
