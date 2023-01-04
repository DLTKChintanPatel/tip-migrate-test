import GridController from "../../../../grid/grid.controller";
import { GridComponent, gridDoubleClick } from "../../../../tipBasicComponents/grid/grid.component";
import { TipGridColumn } from "../../../../tipBasicComponents/grid/grid.types";

export class FindFormGridUtils {
    constructor() {

    }

    getDefaultFindFormGridConfig(gridContainer: string, columns: TipGridColumn[], multiSelect?: boolean, gridDoubleClickAction?: Function, onRowSelected?: Function) {
        let gridConfig = GridComponent.getGridDefaultConfig(gridContainer);   
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.height = 320;
        gridConfig.selection = {
            "mode":                 multiSelect ? 'multiple' : 'single',
            "showCheckBoxesMode":   multiSelect ? 'always' : 'none'
        }
    
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes([0]);
                if (onRowSelected) {
                    let rowdata = e.component.getSelectedRowsData()[0];
                    if (rowdata) {
                        onRowSelected(rowdata);
                    }
                }
            }
        };
        if (gridDoubleClickAction || onRowSelected) {
            gridConfig.onRowClick = (e) => {
                if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                    if (onRowSelected) {
                        onRowSelected(e.data);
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
