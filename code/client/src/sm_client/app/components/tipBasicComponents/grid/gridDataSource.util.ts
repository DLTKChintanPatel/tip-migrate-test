import DataSource from "devextreme/data/data_source";
import dxDataGrid from "devextreme/ui/data_grid";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import lodash from 'lodash';

type InitializeSelectionOptions<T> = {
    changeRecordSelection: (record: T) => any,
    forceSelection?: boolean
    getState?: () => any
}

type ApplyFilterSortingOptions<T> = {
    changeRecordSelection: (record: T) => any,
}

export class TipGridDataSource<T> {
    firstLoad: boolean = true;
    filters: any;
    sortOptions: any;
    mapSource: DataSource;
    afterGridSelectionCleared: (dataGrid: dxDataGrid) => any;
    constructor(
        public getOriginalList: () => T[],
        public getResultantList: () => T[],
        public getCurrentSelectedRecord: () => T,
        public getCurrentSelectedIndex: () => number,
        public setResultantList: (records: T[]) => void,
        public setCurrentSelectedRecord: (record: T | null) => void,
        public setCurrentSelectedIndex: (index: number) => void,
        ) {
        this.refreshMapSource();
    }

    refreshMapSource() {
        const originalList = this.getOriginalList();
        this.mapSource = new DataSource({
            "store": originalList ? originalList.slice() : [],
            "paginate": false
        });
    }

    initializeSelectionOnContentReady(dataGrid: dxDataGrid, options: InitializeSelectionOptions<T>) {
        const originalList = this.getOriginalList();
        let currentSelectedRecord = this.getCurrentSelectedRecord();
        let currentSelectedIndex = this.getCurrentSelectedIndex();
        if (!objectIsEmpty(originalList)) {
            let keys = dataGrid.getSelectedRowKeys();
            if (this.firstLoad) {
                this.firstLoad = false;

                const resultantList = this.getStoredArrayInMapSource();
                this.setResultantList(resultantList);
                if (!objectIsEmpty(resultantList)) {
                    currentSelectedIndex = this.getNewSelectedIndexIfNothingSelected();
                    currentSelectedRecord = lodash.cloneDeep(resultantList[currentSelectedIndex]);
                    this.setCurrentSelectedRecord(currentSelectedRecord);
                } else {
                    currentSelectedIndex = -1;
                }
                this.setCurrentSelectedIndex(currentSelectedIndex);
                if (currentSelectedIndex >= 0) {
                    options.changeRecordSelection(currentSelectedRecord);
                }
            } else if (options.forceSelection && keys.length === 0 && !objectIsEmpty(this.getResultantList())){
                currentSelectedIndex = this.getNewSelectedIndexIfNothingSelected();
                currentSelectedRecord = lodash.cloneDeep(this.getResultantList()[currentSelectedIndex]);
                this.setCurrentSelectedRecord(currentSelectedRecord);
                this.setCurrentSelectedIndex(currentSelectedIndex);
                options.changeRecordSelection(currentSelectedRecord);
            }
        } else {
            this.setResultantList([]);
        }
    }

    storeState(dataGrid: dxDataGrid, setter: (state: any) => void) {
        const state = dataGrid.state();
        delete state.selectedRowKeys;
        setter(dataGrid.state())
    }

    getNewSelectedIndexIfNothingSelected() {
        let currentSelectedIndex = 0;
        const currentSelectedRecord = this.getCurrentSelectedRecord();
        if(currentSelectedRecord) {
           let resultantList = this.getResultantList();
           for (let i = 0; i < resultantList.length; i++) {
                if (this.isEqual(resultantList[i], currentSelectedRecord)) {
                    currentSelectedIndex = i;
                    break;
                }
            }
        }
        return currentSelectedIndex < 0 ? 0: currentSelectedIndex;
    }

    isEqual(obj1, obj2): boolean {
        if (!obj1 || !obj2) {
            return obj1 === obj2;
        }
    
        if (Object.keys(obj1).length !== Object.keys(obj2).length) {
            return false;
        }
    
        for (let key in obj1) {
            if (obj1.hasOwnProperty(key)) {
                if (!obj2.hasOwnProperty(key)) {
                    return false;
                }
                if (typeof obj1[key] === 'object' && typeof obj2[key] === 'object') {
                    if (!this.isEqual(obj1[key], obj2[key])) {
                        return false;
                    }
                } else if (obj1[key] !== obj2[key]) {
                    return false;
                }
            }
        }
    
        return true;
    }

    applyFilterAndSortingChanges(dataGrid: dxDataGrid, options: ApplyFilterSortingOptions<T>) {
        if (!objectIsEmpty(this.getOriginalList())) {
            let newFilter = dataGrid.getCombinedFilter();
            let newSortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            let isFilterOrSortChanged = TipGridDataSource.isNewFilterOrSortApplied(this.filters, newFilter, this.sortOptions, newSortOptions);

            if (isFilterOrSortChanged) {
                this.filters = newFilter;
                this.sortOptions = newSortOptions;
                this.mapSource.filter(this.filters ? this.filters : null);
                this.mapSource.sort(this.sortOptions ? this.sortOptions : null);
                this.setResultantList(this.getStoredArrayInMapSource())

                if (this.filters || this.sortOptions) {
                    this.mapSource.load()
                        .then((items) => {
                            this.setResultantList(items);
                            this.setRecordAfterSortOrFilterChanged(items, dataGrid, options);
                        });
                } else {
                    this.setRecordAfterSortOrFilterChanged(this.getResultantList(), dataGrid, options);
                }
            }
        }
    }

    setRecordAfterSortOrFilterChanged(items: T[], dataGrid: dxDataGrid, options: ApplyFilterSortingOptions<T>) {
        let currentSelectedIndex = items.indexOf(this.getCurrentSelectedRecord());
        if (currentSelectedIndex == -1) {
            if (items.length > 0) {
                this.setCurrentSelectedIndex(0);
                this.setCurrentSelectedRecord(items[0]);
                options.changeRecordSelection(items[0]);
            } else {
                this.clearGridSelection(dataGrid);
            }
        } else {
            this.setCurrentSelectedIndex(currentSelectedIndex);
            options.changeRecordSelection(this.getCurrentSelectedRecord());
        }
    }

    clearGridSelection(dataGrid: dxDataGrid) {
        this.setCurrentSelectedIndex(-1);
        this.setCurrentSelectedRecord(null);
        if (dataGrid) {
            dataGrid.deselectAll();
        }
        if (this.afterGridSelectionCleared) {
            this.afterGridSelectionCleared(dataGrid);
        }
    }

    getStoredArrayInMapSource() {
        return (this.mapSource.store() as any)._array.slice();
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