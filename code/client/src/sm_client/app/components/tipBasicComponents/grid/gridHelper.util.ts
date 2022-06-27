
import DataService from "../../../../../sm_client/app/common/dataservice/dataService";
import dxDataGrid from 'devextreme/ui/data_grid';
import { TipDxListHelper } from "../abstracts/tip-dx-list-helper";

export class GridHelper extends TipDxListHelper{
    constructor(dataService: DataService, gridContainer: string, genericConfigName: string, gridInstance: dxDataGrid) {
        super(dataService, gridContainer, genericConfigName, gridInstance)
    }
    static scrollToSelectedListRowAndPage (dataGrid: dxDataGrid, rowIndex: number, rowKey: any) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex ).then(() => {
                    this.scrollToSelectedListRowStandard(dataGrid, rowKey);
                })
            } else {
                this.scrollToSelectedListRowStandard(dataGrid);
            }
        }
    }

    static scrollToSelectedListRowStandard (dataGrid: dxDataGrid, rowKey?: any) {
        if(!rowKey) {
            rowKey = dataGrid.getSelectedRowKeys()[0]
        }
        dataGrid.navigateToRow(rowKey);
    }
}
