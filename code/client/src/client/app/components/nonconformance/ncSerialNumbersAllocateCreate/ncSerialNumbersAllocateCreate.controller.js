'use strict';
import $log from 'hlog';

class NcSerialNumbersAllocateCreateController {
    constructor($state) {
        this.name = 'ncSerialNumbersAllocateCreate';
        this.$state = $state;

        this.currentPage = 0;
        this.pageSize = 50;
        this.allSelected = false;

        this.serialNumberList = [
            {
                SerialNumber: '123045678911243101',
                Selected: true
            },
            {
                SerialNumber: '123045678911243113',
                Selected: true
            },
            {
                SerialNumber: '123045678911243114',
                Selected: true
            }
        ];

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
        this.$state.go('app.nonconformance.nclist');
    }
    onclickCreateNC(selecteditems) {
        $log.info('Create SN Cancel Onclick');
        for (let i = this.serialNumberList.length - 1; i >= 0; i--) {
            if (this.serialNumberList[i].Selected) {
                //add to selected list to create Noncon.
                this.serialNumberList.splice(i, 1);
            }
        }
        this.$state.go('app.nonconformance.nccreate');
    }
}


export default NcSerialNumbersAllocateCreateController;
