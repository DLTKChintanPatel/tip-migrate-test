import DataSource from "devextreme/data/data_source";
import dxDataGrid from "devextreme/ui/data_grid";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import * as lodash from 'lodash';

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
        public setCurrentSelectedRecord: (record: T | {}) => void,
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
				this.refreshMapSource();
                this.firstLoad = false;
                const resultantList = this.getStoredArrayInMapSource();
                this.setResultantList(resultantList);
                if (!objectIsEmpty(resultantList)) {
                    currentSelectedIndex = this.getNewSelectedIndexIfNothingSelected();
                    currentSelectedRecord = resultantList[currentSelectedIndex];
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
                currentSelectedRecord = this.getResultantList()[currentSelectedIndex];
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
        setter(state)
    }

    getNewSelectedIndexIfNothingSelected() {
        let currentSelectedIndex = 0;
        const currentSelectedRecord = this.getCurrentSelectedRecord();
        if(currentSelectedRecord) {
            let resultantList = this.getResultantList();
            currentSelectedIndex = this.getIndexOf(resultantList, currentSelectedRecord);
        }
        return currentSelectedIndex < 0 ? 0: currentSelectedIndex;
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
        let currentSelectedIndex = this.getIndexOf(items, this.getCurrentSelectedRecord());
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
        this.setCurrentSelectedRecord({});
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

    getIndexOf(list: any[], currentSelectedRecord: any): number {
        let currentSelectedIndex: number = -1;
        for (let i = 0; i < list.length; i++) {
            if (lodash.isEqual(list[i], currentSelectedRecord)) {
                currentSelectedIndex = i;
                break;
            }
        }
        return currentSelectedIndex;
    }

	setFirstLoad(val: boolean): void {
		this.firstLoad = val;
	}

	removeFromGrid(matchingProperties: { [key: string]: any }): void {
	
		const originalList = this.getOriginalList();
		const resultantList = this.getResultantList();
		
		let currentSelectedIndex = this.getCurrentSelectedIndex();

		// Find and remove from original list
		const originalIndex = originalList.findIndex(row => {
			return Object.keys(matchingProperties).every(key => row[key] === matchingProperties[key]);
		});
		if (originalIndex !== -1) {
			originalList.splice(originalIndex, 1);
		}

		// Find and remove from resultant list
		const resultantIndex = resultantList.findIndex(item => {
			return Object.keys(matchingProperties).every(key => item[key] === matchingProperties[key]);
		});

		if (resultantIndex !== -1) {
			resultantList.splice(resultantIndex, 1);
			this.setResultantList(resultantList);

			if (resultantList.length > 0) {
				if (resultantList.length === currentSelectedIndex) {
					currentSelectedIndex--;
				}
				this.setCurrentSelectedIndex(currentSelectedIndex);
				this.setCurrentSelectedRecord(lodash.cloneDeep(resultantList[currentSelectedIndex]));
			} else {
				this.setCurrentSelectedIndex(-1);
				this.setCurrentSelectedRecord({});
			}

			// Refresh the map source to reflect changes
			this.refreshMapSource();
		}
	}
}