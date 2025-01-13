import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipPaginatedGridStateInfo } from '../grid/grid.types';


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

    @Output() onNavigation = new EventEmitter<any>();
	  

    constructor() { }
    ngOnInit(): void { 
      console.log("tip-nav-bar navigationList" , this.navigationList);
      console.log("tip-nav-bar currentRecordIndex", this.currentRecordIndex);
      console.log("tip-nav-bar hidden", this.hidden);
      console.log("tip-nav-bar currentGridState", this.currentGridState);
      console.log("tip-nav-bar allowPrevious", this.allowPrevious);
      console.log("tip-nav-bar allowNext", this.allowNext);
    }

    ngAfterViewInit(): void {
      
      
    }

    firstRecord(){
      this.navigateToRecord(0);
    }

    prevRecord(){
      this.navigateToRecord(-1);
    }

    nextRecord(){
      this.navigateToRecord(1);
    }

    lastRecord(){
      if(this.navigationList.length > 1){
        this.navigateToRecord(this.navigationList.length);
      }
    }
    navigateToRecord(indexMove: number) {
      const currentPageRowCnt = this.navigationList.length; //3
     
      if (this.navigationList) {
        if (indexMove == 0) {
            this.selectGridRow(0, this.navigationList);
        } else if (indexMove >= currentPageRowCnt - 1) {
            this.selectGridRow(currentPageRowCnt - 1, this.navigationList);
        } else {
            this.selectGridRow(this.currentRecordIndex + indexMove, this.navigationList);
        }
      }
    }
    selectGridRow(index: number, navigationList: any[]) {
      if(index > -1){
        //this.domain.allSelectedRecordIndex = index;
        let record = navigationList[index];
        this.currentRecordIndex = index;
        //this.setRecord(navigationList[index]);
        if(this.currentGridState.selectedRowDataAcrossPages.has(index)){
            let object = this.currentGridState.selectedRowDataAcrossPages.get(index);
            if(object){
              // this.currentRecordIndex = object.rowIndex;
              this.currentGridState.selectedHeaderRowIndex = object.rowIndex;
              this.currentGridState.selectedHeaderRowPageIndex = object.pageIndex;
            }
        }else{
          this.currentGridState.selectedHeaderRowIndex = index;
        }  
        let data = {
          "index" : this.currentRecordIndex,
          "record" : record,
          "currentGridState": this.currentGridState
        } 
        this.onNavigation.emit(data);
      }
      
    }

    isHidden(){
      return this.hidden;
    }

    allowPrev(){
      return this.allowPrevious;
    }

    allowNxt(){
      return this.allowNext;
    }
  } 