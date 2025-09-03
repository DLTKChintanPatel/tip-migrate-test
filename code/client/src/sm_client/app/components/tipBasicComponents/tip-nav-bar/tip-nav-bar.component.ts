import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { TipPaginatedGridStateInfo } from '../grid/grid.types';
import lodash from 'lodash';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';


@Component({
    selector: 'tip-nav-bar',
    templateUrl: './tip-nav-bar.html',
    standalone: false
})

export class TipNavigationBarComponent implements OnInit, AfterViewInit {

	@Input() lang: any;
	@Input() currentGridState: TipPaginatedGridStateInfo;
	@Input() allowPrevious: boolean;
	@Input() allowNext: boolean;
	
	/**
	 * Key extraction mode for record navigation
	 * - 'standard': Uses currentGridState.rowKeyProperty directly (default, backward compatible)
	 * - 'gtProcess': Uses smart key extraction for GT Process dynamic keys
	 */
	@Input() keyExtractionMode?: 'standard' | 'gtProcess' = 'standard';

	@Output() onNavigation = new EventEmitter<TipNavigationEvent>();


	constructor() { }
	ngOnInit(): void {
	}

	ngAfterViewInit(): void {

	}

	firstRecord(): void {
		if (this.currentGridState.allSelectedRows.length > 1) {
			this.onNavigationEmit(this.getFirstSelectedIndex());
			return;
		}
		this.navigateToRecord(0);
	}

	prevRecord(): void {
		if (this.currentGridState.allSelectedRows.length > 1) {
			this.navigateBetweenSelectedRecords(-1);
			return;
		}
		this.navigateToRecord(-1);
	}

	nextRecord(): void {
		if (this.currentGridState.allSelectedRows.length > 1) {
			this.navigateBetweenSelectedRecords(1);
			return;
		}
		this.navigateToRecord(1);
	}

	lastRecord(): void {
		if (this.currentGridState.allSelectedRows.length > 1) {
			this.onNavigationEmit(this.getLastSelectedIndex());
			return;
		}
		this.navigateToRecord(2);
	}

	isFirstRecordSelected(): boolean {
		if(isNullOrEmpty(this.currentGridState.selectedHeaderRow)) {
			return true;
		}
		if(this.currentGridState.allSelectedRows.length === 1) {
            return this.currentGridState.selectedHeaderRow.rowIndex === 0;
        } else {
            return this.getFirstSelectedIndex() == this.getIndex(this.currentGridState.selectedHeaderRow.pageIndex, this.currentGridState.selectedHeaderRow.rowIndex);;
        }  
	}

	isLastRecordSelected(): boolean {
		if(isNullOrEmpty(this.currentGridState.selectedHeaderRow)) {
			return true;
		}
		if(this.currentGridState.allSelectedRows.length === 1) {
			let totalRecords = this.currentGridState.pageData.get(this.currentGridState.selectedHeaderRow.pageIndex);
            return this.currentGridState.selectedHeaderRow.rowIndex === totalRecords.length-1;
        } else {
            return this.getLastSelectedIndex() == this.getIndex(this.currentGridState.selectedHeaderRow.pageIndex, this.currentGridState.selectedHeaderRow.rowIndex)
        }  
	}

	getFirstSelectedIndex(): number {
		let firstSelectedIndex = 10000000;
		this.currentGridState.allSelectedRows.forEach((row) => {
			firstSelectedIndex = Math.min(this.getIndex(row.pageIndex, row.rowIndex), firstSelectedIndex);
		})
		return firstSelectedIndex;
	}

	getLastSelectedIndex(): number {
		let lastSelectedIndex = -1;
		this.currentGridState.allSelectedRows.forEach((row) => {
			lastSelectedIndex = Math.max(this.getIndex(row.pageIndex, row.rowIndex), lastSelectedIndex);
		})
		return lastSelectedIndex;
	}

	navigateToRecord(indexMove: number): void {

		let currentIndex = this.currentGridState.selectedHeaderRow.rowIndex;
		switch (indexMove) {
			case 1:
				currentIndex = currentIndex + 1;
				break;
			case -1:
				currentIndex = currentIndex - 1;
				break;
			case 0:
				currentIndex = 0;
				break;
			case 2:
				currentIndex = this.currentGridState.pageData.get(this.currentGridState.currentPageIndex).length - 1;
		}

		let record = this.currentGridState.pageData.get(this.currentGridState.currentPageIndex)[currentIndex];
		this.currentGridState.selectedHeaderRowIndex = currentIndex; 
		let rowKey = this.extractRowKey(record);
		this.currentGridState.allSelectedRows = [{rowKey: rowKey, pageIndex: this.currentGridState.currentPageIndex, rowIndex: currentIndex, rowData: record}];
		this.currentGridState.selectedHeaderRow = {rowKey: rowKey, pageIndex: this.currentGridState.currentPageIndex, rowIndex: currentIndex, rowData: record};
		let data = {
			"index": currentIndex,
			"record": record,
			"currentGridState": this.currentGridState
		}
		this.onNavigation.emit(data);
	}
	
	navigateBetweenSelectedRecords(direction: number): void {

		let allSelectedListRows = lodash.cloneDeep(this.currentGridState.allSelectedRows);
		let prevSelectedIndex = -1, nextSelectedIndex = 10000000;
		let prevSelectedHeaderRowIndex = this.getIndex(this.currentGridState.selectedHeaderRow.pageIndex, this.currentGridState.selectedHeaderRow.rowIndex);

		for (let i = 0; i < allSelectedListRows.length; i++) {
			let selectedRowIndex = this.getIndex(allSelectedListRows[i].pageIndex, allSelectedListRows[i].rowIndex)
			if (selectedRowIndex < prevSelectedHeaderRowIndex) {
				prevSelectedIndex = Math.max(prevSelectedIndex, selectedRowIndex);
			} else if (selectedRowIndex > prevSelectedHeaderRowIndex) {
				nextSelectedIndex = Math.min(nextSelectedIndex, selectedRowIndex);
			}
		}

		let currentRecordIndex = direction > 0 ? nextSelectedIndex : prevSelectedIndex;

		this.onNavigationEmit(currentRecordIndex);
	}

	allowPrev(): boolean {
		return  this.allowPrevious && !this.isFirstRecordSelected();
	}

	allowNxt(): boolean {
		return  this.allowNext && !this.isLastRecordSelected();
	}

	getIndex(pageIndex: number, rowIndex: number) {
		return pageIndex * 100 + rowIndex;
	}

	onNavigationEmit(selectedRowIndex: number) {
		
		let rowIndex = selectedRowIndex % 100;
		let pageIndex = Math.floor(selectedRowIndex / 100);
		let record = this.currentGridState.pageData.get(pageIndex)[rowIndex] as Object;
		let rowKey = this.extractRowKey(record);
		this.currentGridState.selectedHeaderRow = { rowKey: rowKey, pageIndex: pageIndex, rowIndex: rowIndex, rowData: record };
		this.currentGridState.selectedHeaderRowIndex = rowIndex;
		this.currentGridState.selectedHeaderRowPageIndex = pageIndex;
	
		const data: TipNavigationEvent = {
			"index": rowIndex,
			"record": record,
			"currentGridState": this.currentGridState
		}
		this.onNavigation.emit(data);
	}

	/**
	 * Extracts row key from record based on keyExtractionMode
	 * @param record The data record
	 * @returns Extracted key value (string, number, or array for composite keys)
	 */
	private extractRowKey(record: any): any {
		if (this.keyExtractionMode === 'gtProcess') {
			return this.extractGtProcessKey(record);
		}
		
		// Standard mode: use rowKeyProperty directly (backward compatible)
		return record[this.currentGridState.rowKeyProperty as keyof typeof record];
	}

	/**
	 * Smart key extraction for GT Process dynamic keys
	 * @param record The GT Process data record
	 * @returns Appropriate key based on record type and status
	 */
	private extractGtProcessKey(record: any): any {
		try {
			// For Started/Completed records (inspStatus 'S' or 'C'): use gtsn
			if (record.inspStatus === 'S' || record.inspStatus === 'C') {
				console.log('TIP-NAV-BAR: Extracting gtsn key for Started/Completed record:', record.gtsn);
				return record.gtsn;
			}
			
			// For Waiting records (inspStatus 'W')
			if (record.inspStatus === 'W') {
				// If has pmType, it's a Waiting PM record - use gtPmSn key
				if (record.pmType && !isNullOrEmpty(record.pmType)) {
					// PHASE 3.2: Using GT_PM_SN as unique key for waiting PM records
					console.log('TIP-NAV-BAR: Extracting gtPmSn key for Waiting PM record:', record.gtPmSn);
					return record.gtPmSn;
					
					// COMPOSITE KEY LOGIC - PRESERVED FOR FUTURE TESTING - COMMENTED OUT
					// const compositeKey = [record.toolNum, record.pmType];
					// console.log('TIP-NAV-BAR: Extracting composite key for Waiting PM record:', compositeKey);
					// return compositeKey;
				} else {
					// Waiting Calibration record - use single toolNum
					console.log('TIP-NAV-BAR: Extracting toolNum key for Waiting Calibration record:', record.toolNum);
					return record.toolNum;
				}
			}
			
			// Fallback: use toolNum or gtsn
			const fallbackKey = record.toolNum || record.gtsn;
			console.log('TIP-NAV-BAR: Using fallback key:', fallbackKey);
			return fallbackKey;
			
		} catch (error) {
			console.error('TIP-NAV-BAR: Error extracting GT Process key, falling back to toolNum:', error);
			return record.toolNum || record.gtsn;
		}
	}
}

export type TipNavigationEvent = {
	index?: number,
	record?: any,
	currentGridState?: TipPaginatedGridStateInfo
}