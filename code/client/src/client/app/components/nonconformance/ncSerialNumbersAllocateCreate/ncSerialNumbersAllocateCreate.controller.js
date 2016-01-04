'use strict';
import $log from 'hlog';

class NcSerialNumbersAllocateCreateController {
    constructor($state) {
        this.name = 'ncSerialNumbersAllocateCreate';
        debugger;
        this.$state = $state;

        this.currentPage = 0;
        this.pageSize = 50;
        this.allSelected = false;

        this.serialNumberList = [];

    } // end of constructor
    numberOfPages() {
        $log.info('number of pages called');
        return Math.ceil(this.serialNumberList.length / this.pageSize);
    }
    onclickAllSerialNumbers() {
        $log.info('Select All Numbers Onclick');
        this.allSelected = !this.allSelected;
        this.serialNumberList.forEach(function(element) {
            element.Selected = this.allSelected;
        }, this);
    }
    onclickCancel() {
        $log.info('Create SN Cancel Onclick');
        this.navigateToList(null);
    }
    onclickCreateNC(selecteditems) {
        $log.info('Create SN Cancel Onclick');
        for (let i = this.serialNumberList.length - 1; i >= 0; i--) {
            if (this.serialNumberList[i].Selected) {
                //add to selected list to create Noncon.
                this.serialNumberList.splice(i, 1);
            }
        }
        this.navigateToCreate(ncCreateObj, ncList, serialNumbers);
    }
}


export default NcSerialNumbersAllocateCreateController;
