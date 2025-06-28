import { DxGanttComponent } from "devextreme-angular"
import { DxoDependenciesComponent, DxoEditingComponent, DxoResourceAssignmentsComponent, DxoResourcesComponent, DxoTasksComponent, DxoToolbarComponent } from "devextreme-angular/ui/nested"
import { ContentReadyEvent, ContextMenuPreparingEvent } from "devextreme/ui/gantt"
import { LabelValuePairDTO } from "src/sm_client/app/common/dataservice/dto/labelValuePairDTO.model"

export type TipGanttTasks = {
    dataSource?: DxoTasksComponent["dataSource"]
}

export type TipGanttDependencies = {
    dataSource?: DxoDependenciesComponent["dataSource"]
}

export type TipGanttResources = {
    dataSource?: DxoResourcesComponent["dataSource"]
}

export type TipGanttResourceAssignments = {
    dataSource?: DxoResourceAssignmentsComponent["dataSource"]
}

export type TipGanttEditing = {
    enabled?: DxoEditingComponent["enabled"]
}

export type TipGanttToolbar = {
    items?: DxoToolbarComponent["items"]
}

export type TipGanttConfig = {
    taskTitlePosition?: DxGanttComponent["taskTitlePosition"],
    showRowLines?: DxGanttComponent["showRowLines"],
    height?: DxGanttComponent["height"],
    columns?: DxGanttComponent["columns"],
    stripLines?: TipGanttStripLines,
    onContentReady?: ($event: ContentReadyEvent) => any,
    onContextMenuPreparing?: ($event: ContextMenuPreparingEvent) => any,
    tasks?: TipGanttTasks,
    dependencies?: TipGanttDependencies,
    resources?: TipGanttResources,
    resourceAssignments?: TipGanttResourceAssignments,
    editing?: TipGanttEditing,
    toolbar?: TipGanttToolbar
}

export type TipGanttExportConfig = {
    "headerFields"?: LabelValuePairDTO[],
    "footerFields"?: LabelValuePairDTO[],
    "tasks"?: any[],
    "exportGanttToPdfOnClick"?: () => any
}
export type TipGanttDefaultConfigOptions = {
  showProgressLine?: boolean,
  exportConfig?: TipGanttExportConfig,
  currentProgressDate?: string|Date
}

export type TipGanttId = number;
export type TipGanttStripLines = DxGanttComponent["stripLines"];
export interface TipGanttTask {
    /** unique id of task */
    id: TipGanttId,
    /** id of parent task */
    parentId: TipGanttId,
    /** title of the task */
    title?: string,
    /** start time of the task */
    start: Date,
    /** end time of the task */
    end: Date,
    /** range 0 to 100, current progress of the task */
    progress?: number,
    /** intended color of the bar */
    color?: string
}
export interface TipGanttDependency {
    /** unique id of task */
    id: TipGanttId;
    /** predecessor task id */
    predecessorId: TipGanttId;
    /** predecessor task id */
    successorId: TipGanttId;  
    /** type of dependency. 0,1,2,3 */
    type: number;
}