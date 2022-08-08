
import DataService from "../../../../../sm_client/app/common/dataservice/dataService";
import dxDataGrid from 'devextreme/ui/data_grid';
import { TipDxListHelper } from "../abstracts/tip-dx-list-helper";
import lodash from "lodash";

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

    static isNewFilterOrSortApplied(previousFilter, newFilter, previousSortOption, newSortOption) {
        if (!previousFilter && !newFilter) { // why? because, lodash says null != undefined
            newFilter = null;
            previousFilter = null;
        }
        if (!previousSortOption && !newSortOption) { // why? because, lodash says null != undefined
            newSortOption = null;
            previousSortOption = null;
        }
        let isFilterChanged = !lodash.isEqual(previousFilter, newFilter);
        let isSortChanged = !lodash.isEqual(previousSortOption, newSortOption);
        return isFilterChanged || isSortChanged;
    }
}
