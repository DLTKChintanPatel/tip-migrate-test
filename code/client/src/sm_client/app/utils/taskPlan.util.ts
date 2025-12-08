import * as lodash from 'lodash';
import { RowDraggingReorderEvent } from "devextreme/ui/data_grid";
import { TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { TaskPlanUtilParamsType } from "./utilTypes";
import { GridHelper } from "../components/tipBasicComponents/grid/gridHelper.util";
import { isObjectNullOrEmpty } from "./objectUtils";

export default class TaskPlanUtil {
    constructor() {}

    static getTaskPlanGridConfig<ComponentType, GridConfigType>(params: TaskPlanUtilParamsType<ComponentType>): TipGridConfig<GridConfigType> {
        
        let gridConfig = GridComponent.getGridDefaultConfig(params.container); //Load default config from Grid Component
        gridConfig.columns = params.columns;
        gridConfig.editing = {
    mode: "cell",
            allowUpdating: params.gridCanEdit,
        };
        gridConfig.selection = {
            mode: "multiple",
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 400;
        gridConfig.scrolling = {
            mode: "standard",
        };

        gridConfig.onRowClick = (e) => {
            // TODO: Fix hlog usage - $log.info("onRowClick", e);
            if (e.data && e.rowType != "group" && e.rowType != "groupFooter") {
                e.component.selectRows(e.key, true);
            }
        };
        gridConfig.rowDragging = {
            allowReordering: params.gridCanEdit,
            onReorder: this.onReorderTask.bind(
                params.parentComponent,
                params.module,
                params.taskPlanGridDataName,
                params.taskPlanGridName,
            ),
            showDragIcons: false,
        };

        gridConfig.onRowPrepared = (e) => {
            // TODO: Fix hlog usage - $log.info("rowPrepared", e);
            if (e.rowType != "data") {
                return;
            }
        };
        gridConfig.stateStoring = params.gridHelper.initGridStateStoring();
		gridConfig.toolbar = params.gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    static onReorderTask(
        this: any,
        module: string,
        taskPlanGridDataName: string,
        taskPlanGridName: string,
        e: RowDraggingReorderEvent
    ): void {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = this[taskPlanGridDataName].indexOf(
            visibleRows[e.toIndex].data
        );
        const draggingIndex = this[taskPlanGridDataName].indexOf(e.itemData);
        const draggingRowKey = this[taskPlanGridDataName][draggingIndex];
        const targetRowKey = this[taskPlanGridDataName][targetIndex];
        if (TaskPlanUtil.draggingAllowed(module, this[taskPlanGridDataName], draggingIndex, targetIndex)) {
            // Remove task from original position and insert at new position
            this[taskPlanGridDataName].splice(draggingIndex, 1);
            this[taskPlanGridDataName].splice(targetIndex, 0, draggingRowKey);

            // Resequence all tasks to ensure sequential numbering (1, 2, 3, ...)
            for (let i = 0; i < this[taskPlanGridDataName].length; i++) {
                this[taskPlanGridDataName][i].taskSequence = i + 1;
            }

            this.isRowUpdated = true;
            this[taskPlanGridName].getGridInstance().refresh();
            this[taskPlanGridName].getGridInstance().repaint();
        }
    }

    static draggingAllowed(module: string, taskPlanGridData: any[], draggingIndex: number, targetIndex: number): boolean {
        if (module == "APQ") {
            for (let index = Math.min(draggingIndex, targetIndex); index <= Math.max(draggingIndex, targetIndex); index++) {
                if (taskPlanGridData[index] && taskPlanGridData[index].isHeader === "T") {
                    return false;
                }
            }
        }
        return true;
    }

    static isCompleteDisabled<T>(dataGrid: any, isScreenViewOnlyOrExistingCondition: boolean, isTaskCompleted: (row: T) => boolean): boolean {
        if (isScreenViewOnlyOrExistingCondition) {
            return true;
        }
        let rows: T[] = GridHelper.getSelectedRowsData<T>(dataGrid);
        if (rows.length === 0) {
            return true;
        }
        let allCompleted = rows.every(row => isTaskCompleted(row));
        let allOpen = rows.every(row => !isTaskCompleted(row));
        return !(allCompleted || allOpen);
    }
  
    static isDeleteDisabledForMultiple<T>(dataGrid: GridComponent, isScreenViewOnlyOrExistingCondition: boolean, isTaskCompleted: (row: T) => boolean): boolean {
        if (isScreenViewOnlyOrExistingCondition) {
            return true;
        }
        let selectedRows: T[] = GridHelper.getSelectedRowsData<T>(dataGrid);
        if (selectedRows.length === 0) {
            return true;
        }
        let allOpen = selectedRows.every(row => !isTaskCompleted(row));
        return !allOpen;
    }

    static isDeleteDisabledForSingle<T>(dataGrid: GridComponent, isScreenViewOnlyOrExistingCondition: boolean, isTaskCompleted: (row: T) => boolean): boolean {
        let selectedRowsData: T[] = GridHelper.getSelectedRowsData<T>(dataGrid);
        if (selectedRowsData.length === 0) {
            return true;
        }
        return isScreenViewOnlyOrExistingCondition || isTaskCompleted(selectedRowsData[0]);
    }
  
    static isTaskViewOnly<T>(row: T, isScreenViewOnlyOrExistingCondition: boolean, isTaskCompleted:(row: T) => boolean): boolean {
        if(isObjectNullOrEmpty(row)) {
            return true;
        }
        return isScreenViewOnlyOrExistingCondition || isTaskCompleted(row);
    }
    
    static isSelectedTaskViewOnly<T>(dataGrid: GridComponent, isScreenViewOnlyOrExistingCondition: boolean, isTaskCompleted: (row: T) => boolean): boolean {
        let selectedRowsData: T[] = GridHelper.getSelectedRowsData<T>(dataGrid);
        if (selectedRowsData.length === 0) {
            return true;
        }
        return isScreenViewOnlyOrExistingCondition || isTaskCompleted(selectedRowsData[0]);
    }
    
    static isTaskEditable<T>(row: T, isScreenNotReadOnlyOrExistingCondition: boolean, isTaskCompleted: (row: T) => boolean): boolean {
        if(isObjectNullOrEmpty(row)) {
            return false;
        }
        return isScreenNotReadOnlyOrExistingCondition && !isTaskCompleted(row);
    }
}
