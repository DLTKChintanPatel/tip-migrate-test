import lodash from "lodash";
import $log from "hlog";
import { RowDraggingReorderEvent } from "devextreme/ui/data_grid";
import { TipGridConfig } from "./grid.types";
import { GridComponent } from "./grid.component";
import { GridHelper } from "./gridHelper.util";

export class TaskPlanGridUtil {
    constructor() {}

    static getTaskPlanGridConfig<ComponentType, GridConfigType>(
        parentComponent: ComponentType,
        container: string,
        gridCanEdit: boolean,
        taskPlanGridDataName: string,
        taskPlanGridName: string,
        gridHelper: GridHelper
    ): TipGridConfig<GridConfigType> {
        
        let gridConfig = GridComponent.getGridDefaultConfig(container); //Load default config from Grid Component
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
        // let draggingSequence = draggingRowKey.taskSequence;
        // let targetSequence = targetRowKey.taskSequence;
        // let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
        let moveTo = lodash.cloneDeep(targetRowKey);
        // this[taskPlanGridDataName].forEach(row => {
        //     if (row.taskSequence > Math.min(targetSequence, draggingSequence) && row.taskSequence < Math.max(targetSequence, draggingSequence)) {
        //         row.taskSequence += draggingDirection;
        //     }
        // });
        // this[taskPlanGridDataName][targetIndex].taskSequence += draggingDirection;
        this[taskPlanGridDataName][draggingIndex].taskSequence =
            moveTo.taskSequence;
        this[taskPlanGridDataName].splice(draggingIndex, 1);
        this[taskPlanGridDataName].splice(targetIndex, 0, draggingRowKey);
        this[taskPlanGridName].getGridInstance().refresh();
        this[taskPlanGridName].getGridInstance().repaint();
    }
}
