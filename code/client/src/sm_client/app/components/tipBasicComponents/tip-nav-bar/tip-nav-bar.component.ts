import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output, input } from "@angular/core";
import { TipPaginatedGridStateInfo } from '../grid/grid.types';
import * as lodash from 'lodash';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
	selector: 'tip-nav-bar',
	templateUrl: './tip-nav-bar.html',
  standalone: true
})

export class TipNavigationBarComponent implements OnInit, AfterViewInit {

	lang = input<any>();
	@Input() currentGridState: TipPaginatedGridStateInfo;
	@Input() allowPrevious: boolean;
	@Input() allowNext: boolean;
	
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

	
	private extractRowKey(record: any): any {
		return record[this.currentGridState.rowKeyProperty as keyof typeof record];
	}

}

export type TipNavigationEvent = {
	index?: number,
	record?: any,
	currentGridState?: TipPaginatedGridStateInfo
}// Missing CommonModule export
