import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { TipPaginatedGridRowMetaData, TipPaginatedGridStateInfo } from "./grid.types";
import lodash from 'lodash';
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

	getRowMetaDataByRowKey(key: any): TipPaginatedGridRowMetaData {
		// Check if we have composite key information
		if (this.gridStateInfo.compositeKeyProperty && Array.isArray(this.gridStateInfo.compositeKeyProperty)) {
			console.log('PAGINATED GRID DOMAIN: Using composite key lookup for key:', key);
			return this.getRowMetaDataByCompositeKey(key, this.gridStateInfo.compositeKeyProperty);
		}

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

	/**
	 * Gets row metadata using composite key comparison
	 * @param key The composite key (array or single value)
	 * @param keyExpr Array of property names for composite key
	 * @returns Row metadata for composite key
	 */
	getRowMetaDataByCompositeKey(key: any, keyExpr: string[]): TipPaginatedGridRowMetaData {
		console.log('PAGINATED GRID DOMAIN: Searching for composite key:', key, 'using keyExpr:', keyExpr);
		
		// First, try to find in selected rows
		let rowData = this.gridStateInfo.allSelectedRows?.find(row => 
			this.compareCompositeKeyValues(row.rowData, keyExpr, key)
		);

		if (isObjectNullOrEmpty(rowData)) {
			// Search in header page results
			const headerIndex = this.getListGridHeaderPageResults().findIndex(row => 
				this.compareCompositeKeyValues(row, keyExpr, key)
			);
			
			if (headerIndex >= 0) {
				const compositeKeyValue = this.extractCompositeKeyValue(this.getListGridHeaderPageResults()[headerIndex], keyExpr);
				rowData = {
					rowKey: compositeKeyValue,
					rowData: this.getListGridHeaderPageResults()[headerIndex],
					rowIndex: headerIndex,
					pageIndex: this.gridStateInfo.selectedHeaderRow.pageIndex
				};
				console.log('PAGINATED GRID DOMAIN: Found row with composite key at index:', headerIndex);
			}
		}

		return rowData;
	}

	/**
	 * Compares composite key values between record and target key
	 * @param record The data record
	 * @param keyExpr Array of property names for composite key
	 * @param targetKey The key to compare against
	 * @returns true if keys match
	 */
	private compareCompositeKeyValues(record: any, keyExpr: string[], targetKey: any): boolean {
		if (!record || !keyExpr || !Array.isArray(keyExpr)) {
			return false;
		}

		try {
			const recordKey = this.extractCompositeKeyValue(record, keyExpr);
			
			// Handle different target key formats
			if (Array.isArray(targetKey) && Array.isArray(recordKey)) {
				// Both are arrays - compare element by element
				if (targetKey.length !== recordKey.length) {
					return false;
				}
				return targetKey.every((val, index) => val === recordKey[index]);
			} else if (Array.isArray(recordKey)) {
				// Record key is array, target key is single value - compare with first element
				return recordKey.length > 0 && recordKey[0] === targetKey;
			} else {
				// Both single values
				return recordKey === targetKey;
			}
		} catch (error) {
			console.error('PAGINATED GRID DOMAIN: Error comparing composite keys:', error);
			return false;
		}
	}

	/**
	 * Extracts composite key value from record data
	 * @param record The data record
	 * @param keyExpr Array of property names for composite key
	 * @returns Composite key value (array)
	 */
	private extractCompositeKeyValue(record: any, keyExpr: string[]): any {
		if (!record || !keyExpr || !Array.isArray(keyExpr)) {
			console.warn('PAGINATED GRID DOMAIN: Invalid parameters for composite key extraction');
			return null;
		}

		try {
			const keyValues = keyExpr.map(prop => record[prop]);
			console.log('PAGINATED GRID DOMAIN: Extracted composite key:', keyValues, 'from keyExpr:', keyExpr);
			return keyValues;
		} catch (error) {
			console.error('PAGINATED GRID DOMAIN: Error extracting composite key:', error);
			return null;
		}
	}

	updateSelectedHeaderRowData(record: any) {
		if(this.getListGridHeaderPageResults().length > this.gridStateInfo.selectedHeaderRowIndex) {
			this.getListGridHeaderPageResults()[this.gridStateInfo.selectedHeaderRowIndex] = record;
        	this.gridStateInfo.selectedHeaderRow.rowData = record;
		}
	}
}