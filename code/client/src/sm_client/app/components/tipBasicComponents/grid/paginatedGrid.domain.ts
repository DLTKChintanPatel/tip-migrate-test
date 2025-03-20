import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { TipPaginatedGridStateInfo } from "./grid.types";
import lodash from 'lodash';

export class PaginatedGridDomain<RowType, EventType> extends EventQueueService<EventType, any> {
	isPivotGridUpdated?: boolean;
	gridStateInfo?: TipPaginatedGridStateInfo = {};

	
	resetGridStateInfo(): void {
		const listQueryInitiated = this.gridStateInfo?.listQueryInitiated ?? false;

		this.gridStateInfo = {};
		this.gridStateInfo.loadOptions = {};
		this.gridStateInfo.selectedRowIndexesInPage = new Map<number, number[]>();
		this.gridStateInfo.pageData = new Map<number, any[]>();
		this.gridStateInfo.allSelectedRows = [];
		this.gridStateInfo.listQueryInitiated = listQueryInitiated;
	}

	setSelectedHeaderRowIndex(index: number): void {
		this.gridStateInfo.selectedHeaderRowIndex = index;
	}

	getListGridCurrentPageResults(): RowType[] {
		if (this.gridStateInfo?.pageData?.has(this.gridStateInfo.currentPageIndex)) {
			return this.gridStateInfo.pageData.get(this.gridStateInfo.currentPageIndex);
		} else {
			return [];
		}
	}

	getListGridHeaderPageResults(): RowType[] {
		if (this.gridStateInfo?.pageData?.has(this.gridStateInfo.selectedHeaderRowPageIndex)) {
			return this.gridStateInfo.pageData.get(this.gridStateInfo.selectedHeaderRowPageIndex);
		} else {
			return [];
		}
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

	getHeaderPageRowCount(): number {
		if (this.gridStateInfo?.selectedHeaderRowPageIndex == null) {
			return 0;
		} else if (this.gridStateInfo?.pageData?.has(this.gridStateInfo.selectedHeaderRowPageIndex)) {
			return this.gridStateInfo.pageData.get(this.gridStateInfo.selectedHeaderRowPageIndex).length;
		} else {
			return 0;
		}
	}

    getAllSelectedListRows(): RowType[] {
        return lodash.cloneDeep(this.gridStateInfo?.allSelectedRows?.map(row => row.rowData) || []);
    }
}