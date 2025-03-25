import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { TipPaginatedGridRowMetaData, TipPaginatedGridStateInfo } from "./grid.types";
import lodash from 'lodash';
import { isObjectNullOrEmpty } from "src/sm_client/app/utils/objectUtils";

export class PaginatedGridDomain<RowType, EventType> extends EventQueueService<EventType, any> {
	isPivotGridUpdated?: boolean;
	gridStateInfo?: TipPaginatedGridStateInfo = {};
	isGridUninitializedAfterRecordCreation?: boolean;

	
	resetGridStateInfo(): void {
		const listQueryInitiated = this.gridStateInfo?.listQueryInitiated ?? false;

		this.gridStateInfo = {};
		this.gridStateInfo.loadOptions = {};
		this.gridStateInfo.selectedRowIndexesInPage = new Map<number, number[]>();
		this.gridStateInfo.pageData = new Map<number, any[]>();
		this.gridStateInfo.allSelectedRows = [];		
		this.isGridUninitializedAfterRecordCreation = false;

		this.gridStateInfo.listQueryInitiated = listQueryInitiated;
	}

	setSelectedHeaderRowIndex(index: number): void {
		this.gridStateInfo.selectedHeaderRowIndex = index;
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
		currentPageData.forEach((data, index) => {
			if(selectedRowIndexes.includes(index)) {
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
}