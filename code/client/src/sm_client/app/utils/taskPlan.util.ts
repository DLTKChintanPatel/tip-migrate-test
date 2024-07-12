import lodash from "lodash";
import $log from "hlog";
import { RowDraggingReorderEvent } from "devextreme/ui/data_grid";
import { TipGridColumn, TipGridConfig } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { GridHelper } from "src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util";

export default class TaskPlanUtil {
    constructor() {}

    static getTaskPlanGridConfig<ComponentType, GridConfigType>(
        parentComponent: ComponentType,
        module: string,
        container: string,
        gridCanEdit: boolean,
        columns: TipGridColumn[],
        taskPlanGridDataName: string,
        taskPlanGridName: string,
        gridHelper: GridHelper
    ): TipGridConfig<GridConfigType> {
        
        let gridConfig = GridComponent.getGridDefaultConfig(container); //Load default config from Grid Component
        gridConfig.columns = columns;
        gridConfig.editing = {
            mode: "cell",
            allowUpdating: gridCanEdit,
        };
        gridConfig.selection = {
            mode: "multiple",
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 400;
        gridConfig.scrolling = {
            mode: "virtual",
        };

        gridConfig.onRowClick = (e) => {
            $log.info("onRowClick", e);
            if (e.data && e.rowType != "group" && e.rowType != "groupFooter") {
                e.component.selectRows(e.key, true);
            }
        };
        gridConfig.rowDragging = {
            allowReordering: gridCanEdit,
            onReorder: this.onReorderTask.bind(
                parentComponent,
                module,
                taskPlanGridDataName,
                taskPlanGridName,
            ),
            showDragIcons: false,
        };

        gridConfig.onRowPrepared = (e) => {
            $log.info("rowPrepared", e);
            if (e.rowType != "data") {
                return;
            }
        };
        gridConfig.stateStoring = gridHelper.initGridStateStoring();
		gridConfig.toolbar = gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    static onReorderTask(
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
            let moveTo = lodash.cloneDeep(targetRowKey);
            this[taskPlanGridDataName][draggingIndex].taskSequence =
                moveTo.taskSequence;
            this[taskPlanGridDataName].splice(draggingIndex, 1);
            this[taskPlanGridDataName].splice(targetIndex, 0, draggingRowKey);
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
}
