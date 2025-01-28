import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipPaginatedGridStateInfo } from '../grid/grid.types';
import lodash, { isNull } from 'lodash';


@Component({
  selector: 'tip-nav-bar',
  templateUrl: './tip-nav-bar.html'
})

export class TipNavigationBarComponent implements OnInit, AfterViewInit {

  @Input() lang: any;
  @Input() navigationList: any[];
  @Input() currentRecordIndex: number | undefined;
  @Input() currentGridState: TipPaginatedGridStateInfo;
  @Input() hidden: boolean;
  @Input() allowPrevious: boolean;
  @Input() allowNext: boolean;
  @Input() navigationAcrossPages: boolean;

  @Output() onNavigation = new EventEmitter<any>();


  constructor() { }
  ngOnInit(): void {
  }

  ngAfterViewInit(): void {

  }

  firstRecord() {
    if (this.currentGridState.allSelectedRows.length > 1) {
      this.navigateToFirstSelectedRecord();
      return;
    }
    this.navigateToRecord(0);
  }

  prevRecord() {
    if (this.currentGridState.allSelectedRows.length > 1) {
      this.navigateBetweenSelectedRecords(-1);
      return;
    }
    this.navigateToRecord(-1);
  }

  nextRecord() {
    if (this.currentGridState.allSelectedRows.length > 1) {
      this.navigateBetweenSelectedRecords(1);
      return;
    }
    this.navigateToRecord(1);
  }

  lastRecord() {
    if (this.currentGridState.allSelectedRows.length > 1) {
      this.navigateToLastSelectedRecord();
      return;
    }
    if (this.navigationList.length > 1) {
      this.navigateToRecord(2);
    }
  }

  isFirstRecordSelected() {
    if(this.currentGridState.allSelectedRows.length < 2) {
      return true;
    }

    let firstSelectedIndex = 10000;
    this.currentGridState.allSelectedRows.forEach((row) => {
      firstSelectedIndex = Math.min(row.rowIndex, firstSelectedIndex);
    })

    return this.getFirstSelectedIndex() != this.currentGridState.selectedHeaderRow.rowIndex
  }

  isLastRecordSelected() {
    if(this.currentGridState.allSelectedRows.length < 2) {
      return true;
    }  
    return this.getLastSelectedIndex() != this.currentGridState.selectedHeaderRow.rowIndex
  }

  getFirstSelectedIndex() {
    let firstSelectedIndex = 10000;
    this.currentGridState.allSelectedRows.forEach((row) => {
      firstSelectedIndex = Math.min(row.rowIndex, firstSelectedIndex);
    })
    return firstSelectedIndex; 
  }

  getLastSelectedIndex() {
    let lastSelectedIndex = -1;
    this.currentGridState.allSelectedRows.forEach((row) => {
      lastSelectedIndex = Math.max(row.rowIndex, lastSelectedIndex);
    })
    return lastSelectedIndex;
  }

  navigateToFirstSelectedRecord() {
    this.onNavigationEmit(this.getFirstSelectedIndex());
  }

  navigateToLastSelectedRecord() {
    this.onNavigationEmit(this.getLastSelectedIndex());
  }

  navigateToRecord(indexMove: number) {

    let currentIndex = this.currentGridState.selectedHeaderRow.rowIndex;
    switch(indexMove) {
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
        currentIndex =  this.currentGridState.pageData.get(this.currentGridState.currentPageIndex).length-1;
    } 

    let record = this.currentGridState.pageData.get(this.currentGridState.currentPageIndex)[currentIndex];
    this.currentGridState.selectedHeaderRow = {pageIndex: this.currentGridState.currentPageIndex, rowIndex:  currentIndex};
    let data = {
      "index": currentIndex,
      "record": record,
      "currentGridState": this.currentGridState
    }
    this.onNavigation.emit(data);
  }
  // selectGridRow(index: number, navigationList: any[]) {

  //   if (index > -1) {
  //     let record = navigationList[index];
  //     this.currentRecordIndex = index;
  //     if (this.navigationAcrossPages && this.currentGridState.selectedRowDataAcrossPagesList[index]) {
  //       let object = this.currentGridState.selectedRowDataAcrossPagesList[index];
  //       if (object) {
  //         this.currentGridState.selectedHeaderRowIndex = object.rowIndex;
  //         this.currentGridState.selectedHeaderRowPageIndex = object.pageIndex;
  //       }
  //     } else {
  //       this.currentGridState.selectedHeaderRowIndex = index;
  //     }
  //     let data = {
  //       "index": this.currentRecordIndex,
  //       "record": record,
  //       "currentGridState": this.currentGridState
  //     }
  //     this.onNavigation.emit(data);
  //   }

  // }

  navigateBetweenSelectedRecords(direction) {

    let allSelectedListRows = lodash.cloneDeep(this.currentGridState.allSelectedRows);
    let prevSelectedIndex = -1, nextSelectedIndex = 10000;
    let prevSelectedHeaderRowIndex = this.currentGridState.selectedHeaderRow.rowIndex;
   
    // for (let i = 0; i < allSelectedListRows.length; i++) {
    //   if(allSelectedListRows[i].rowKey === prevSelectedHeaderRowIndex) {
    //     rowIndex = allSelectedListRows[i].rowIndex;
    //     break;
    //   }
    // }

    for (let i = 0; i < allSelectedListRows.length; i++) {
      if (allSelectedListRows[i].rowIndex < prevSelectedHeaderRowIndex) {
        prevSelectedIndex = Math.max(prevSelectedIndex, allSelectedListRows[i].rowIndex);
      } else if (allSelectedListRows[i].rowIndex > prevSelectedHeaderRowIndex) {
        nextSelectedIndex = Math.min(nextSelectedIndex, allSelectedListRows[i].rowIndex);
      }
    }

    let currentRecordIndex = direction > 0 ? nextSelectedIndex : prevSelectedIndex;
   
    // for(let i=0;i<allSelectedListRows.length;i++) {
    //    if(allSelectedListRows[i].rowKey == prevSelectedHeaderRowIndex) {
    //       this.currentRecordIndex = allSelectedListRows[i+direction].rowKey;
    //       this.currentGridState.selectedHeaderRowIndex = this.currentRecordIndex;
    //       record = this.currentGridState.pageData.get(this.currentGridState.currentPageIndex)[this.currentRecordIndex];
    //       break;
    //    }
    // }
    this.onNavigationEmit(currentRecordIndex);
  }

  isHidden() {
    return this.hidden;
  }

  allowPrev() {
    return this.allowPrevious && this.isFirstRecordSelected();
  }

  allowNxt() {
    return this.allowNext && this.isLastRecordSelected();
  }

  onNavigationEmit(selectedRowIndex: number) {
    let allSelectedListRows = lodash.cloneDeep(this.currentGridState.allSelectedRows);
    let record = this.currentGridState.pageData.get(this.currentGridState.currentPageIndex)[selectedRowIndex];
    let rowKey = allSelectedListRows.filter(row => {
      return row.rowIndex === selectedRowIndex
    })[0].rowKey;
    this.currentGridState.selectedHeaderRow = { rowKey: rowKey, pageIndex: this.currentGridState.currentPageIndex, rowIndex:  selectedRowIndex};
    let data = {
      "index": selectedRowIndex,
      "record": record,
      "currentGridState": this.currentGridState
    }
    this.onNavigation.emit(data);
  }
} 