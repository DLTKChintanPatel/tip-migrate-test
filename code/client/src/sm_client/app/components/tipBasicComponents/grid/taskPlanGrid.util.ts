import lodash from "lodash";
import $log from 'hlog';
import { RowDraggingReorderEvent } from 'devextreme/ui/data_grid';
import { TipGridConfig } from "./grid.types";
import { GridComponent } from "./grid.component";
import { GridHelper } from './gridHelper.util';

export class TaskplanGridUtil {
    constructor() {

    }
    static getTaskPlanGridConfig<ConfigType, GridDataType extends TaskPlanGridDataType, ComponentType>
    (container: string, gridCanEdit: boolean, taskPlanGridData: GridDataType[], gridHelper: GridHelper, 
        taskPlanGrid: GridComponent, componentType: ComponentType): TipGridConfig<ConfigType> {
        
        let gridConfig = GridComponent.getGridDefaultConfig(container); //Load default config from Grid Component
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": gridCanEdit
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 400;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        
    
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, true);
            }
        };
        gridConfig.rowDragging = {
            allowReordering: gridCanEdit,
            onReorder: this.onReorderTask.bind(componentType, taskPlanGridData, taskPlanGrid),
            showDragIcons: false
        };
        
        gridConfig.onRowPrepared = (e) => {
            $log.info('rowPrepared', e);
            if (e.rowType != 'data') {
                return;
            }
        };
        gridConfig.stateStoring = gridHelper.initGridStateStoring();
        gridConfig.toolbar = gridHelper.getToolBarConfig(gridConfig.columns);
        gridConfig.hoverStateEnabled = true;
        return gridConfig;
    }

    static onReorderTask<GridDataType extends TaskPlanGridDataType>(taskPlanGridData: GridDataType[], taskPlanGrid: GridComponent, e: RowDraggingReorderEvent) {
        const visibleRows = e.component.getVisibleRows();
        const targetIndex = taskPlanGridData.indexOf(visibleRows[e.toIndex].data);
        const draggingIndex = taskPlanGridData.indexOf(e.itemData);
        const draggingRowKey = taskPlanGridData[draggingIndex];
        const targetRowKey = taskPlanGridData[targetIndex];
        let draggingSequence = draggingRowKey.taskSequence;
        let targetSequence = targetRowKey.taskSequence;
        let draggingDirection = ( targetSequence < draggingSequence ) ? 1 : -1;
        let moveTo = lodash.cloneDeep( targetRowKey );
        taskPlanGridData.forEach(row => {
            if (row.taskSequence > Math.min(targetSequence, draggingSequence) && row.taskSequence < Math.max(targetSequence, draggingSequence)) {
                row.taskSequence += draggingDirection;
            }
        });
        taskPlanGridData[targetIndex].taskSequence += draggingDirection;
        taskPlanGridData[draggingIndex].taskSequence = moveTo.taskSequence;
        taskPlanGridData.splice(draggingIndex, 1);
        taskPlanGridData.splice(targetIndex, 0, draggingRowKey);
        taskPlanGrid.getGridInstance().refresh();
        taskPlanGrid.getGridInstance().repaint();
    }
}

export type TaskPlanGridDataType = {
    taskSequence?: number;
}