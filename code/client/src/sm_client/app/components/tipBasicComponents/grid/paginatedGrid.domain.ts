import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { TipPaginatedGridRowMetaData, TipPaginatedGridStateInfo } from "./grid.types";
import * as lodash from 'lodash';
import { isNullOrEmptyZeroAsNotNull, isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";
import { GridComponent } from "./grid.component";
import { listNullOrEmpty } from "src/sm_client/app/utils/listUtils";

export class PaginatedGridDomain<RowType, EventType> extends EventQueueService<EventType, any> {
	isPivotGridUpdated?: boolean;
	gridStateInfo?: TipPaginatedGridStateInfo = {};
	isGridUninitializedAfterRecordCreation?: boolean;
	
	resetGridStateInfo(rowKeyProperty: string): void {
		const listQueryInitiated = this.gridStateInfo?.listQueryInitiated ?? false;

		this.gridStateInfo = {};
		this.gridStateInfo.loadOptions = {};
		this.gridStateInfo.selectedRowIndexesInPage = new Map<number, number[]>();
		this.gridStateInfo.pageData = new Map<number, any[]>();
		this.gridStateInfo.allSelectedRows = [];		
		this.isGridUninitializedAfterRecordCreation = false;

		this.gridStateInfo.isGridRowDeletionPerformed = false;
		this.gridStateInfo.deletedRowMetaData = {};

		this.gridStateInfo.listQueryInitiated = listQueryInitiated;
		this.gridStateInfo.rowKeyProperty = rowKeyProperty;
	}

	resetGridStateAfterRecordCreationForOpenQuery(gridComponent: GridComponent) {			
		this.gridStateInfo.listQueryInitiated = true;
		this.gridStateInfo.shouldUpdateSelectionOnNextLoad = false;		
		this.isGridUninitializedAfterRecordCreation = false;
		
		gridComponent.clearGridSettings();
	}

	shouldPerformOpenQueryOnGridLoad() {
		return this.isGridUninitializedAfterRecordCreation && listNullOrEmpty(this.getAllSelectedListRows());
	}

	setSelectedHeaderRowIndex(index: number): void {
		this.gridStateInfo.selectedHeaderRowIndex = index;
	}

	setDeletionPerformed(deletionPerformed: boolean, deletedRowKey?: any): void {
		this.gridStateInfo.isGridRowDeletionPerformed = deletionPerformed;
		if (deletionPerformed && !isNullOrEmptyZeroAsNotNull(deletedRowKey)) {
			this.gridStateInfo.deletedRowMetaData = this.getRowMetaDataByRowKey(deletedRowKey);
		}
	}

	getListGridCurrentPageResults(): RowType[] {
		return this.getRowDataOfPage(this.gridStateInfo.currentPageIndex);
	}

	getListGridHeaderPageResults(): RowType[] {
		return this.getRowDataOfPage(this.gridStateInfo.selectedHeaderRowPageIndex);
	}

	getCurrentPageSelectedRowsData(): RowType[] {
		const currentPageIndex = this.gridStateInfo.currentPageIndex;
		const currentPageData = this.gridStateInfo.pageData?.has(currentPageIndex) ? this.gridStateInfo.pageData.get(currentPageIndex) : [];
		const selectedRowIndexes = this.gridStateInfo.selectedRowIndexesInPage?.has(currentPageIndex) ? this.gridStateInfo.selectedRowIndexesInPage.get(currentPageIndex) : [];

		const selectedRowsData = [];
		const selectedIndexSet = new Set(selectedRowIndexes);
		currentPageData.forEach((data, index) => {
			if(selectedIndexSet.has(index)) {
				selectedRowsData.push(data);
			}
		});

		return selectedRowsData;
	}

	getRowDataOfPage(pageIndex: number): RowType[] {
		if (this.gridStateInfo.pageData?.has(pageIndex)) {
			return this.gridStateInfo.pageData.get(pageIndex);
		} else {
			return [];
		}
	}

    getAllSelectedListRows(): RowType[] {
        return lodash.cloneDeep(this.gridStateInfo.allSelectedRows?.map(row => row.rowData) || []);
    }

	getRowMetaDataByRowKey(key: any): TipPaginatedGridRowMetaData {
		// Standard single key handling
		const keyString = this.gridStateInfo.rowKeyProperty;

		let rowData = this.gridStateInfo.allSelectedRows?.find(row => row.rowKey == key);

		if (isObjectNullOrEmpty(rowData)) {
			const headerIndex = this.getListGridHeaderPageResults().findIndex(row => row[keyString] == key);
			if (headerIndex >= 0) {
				rowData = {
					rowKey: key,
					rowData: this.getListGridHeaderPageResults()[headerIndex],
					rowIndex: headerIndex,
					pageIndex: this.gridStateInfo.selectedHeaderRow.pageIndex
				};
			}
		}

		return rowData;
	}


	updateSelectedHeaderRowData(record: any) {
		if(this.getListGridHeaderPageResults().length > this.gridStateInfo.selectedHeaderRowIndex) {
			this.getListGridHeaderPageResults()[this.gridStateInfo.selectedHeaderRowIndex] = record;
        	this.gridStateInfo.selectedHeaderRow.rowData = record;
		}
	}
}