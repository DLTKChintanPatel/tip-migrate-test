import GridController from "../../../../grid/grid.controller";
import { GridComponent, gridDoubleClick } from "../../../../tipBasicComponents/grid/grid.component";
import { TipGridColumn } from "../../../../tipBasicComponents/grid/grid.types";

export class FindFormGridUtils {
    constructor() {

    }

    getDefaultFindFormGridConfig(gridContainer: string, columns: TipGridColumn[], multiSelect?: boolean, gridDoubleClickAction?: Function, getMemoAttachmentAction?: Function) {
        let gridConfig = GridComponent.getGridDefaultConfig(gridContainer);   
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 320;
        gridConfig.selection = {
            "mode": multiSelect ? 'multiple' : 'single'
        }
    
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                if (getMemoAttachmentAction) {
                    let rowdata = e.component.getSelectedRowsData()[0];
                    if (rowdata) {
                        getMemoAttachmentAction(rowdata);
                    }
                }
            }
        };
        if (gridDoubleClickAction || getMemoAttachmentAction) {
            gridConfig.onRowClick = (e) => {
                if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                    if (getMemoAttachmentAction) {
                        getMemoAttachmentAction(e.data);
                    }
                    if (gridDoubleClick(e) && gridDoubleClickAction) {
                        gridDoubleClickAction(e.component.getSelectedRowsData());
                    }
                }
            };
        }
        return gridConfig;
    }

}
