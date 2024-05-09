'use strict';
import $log from '../../../../hiram-logger.js';
import NonConformanceController from '../nonconformance.controller';
import lodash from 'lodash';

class NcSerialNumbersAssignController extends NonConformanceController {
    constructor(dataService, $state, $stateParams, $q, domain, $scope) {
        super('ncSerialNumbersAssign', dataService, $state, $q, $scope);
        this.currentPage = 0;
        this.pageSize = 50;
        this.allSelected = false;
        let serialNumbers = null;
        this.allowSubmit = false;
        super.activate();
        if (angular.isObject($stateParams.data)) {
            serialNumbers = $stateParams.data;
        } else {
            serialNumbers = dataService.getUser().getUserData().serials;
        }
        this.serialNumberList = lodash.map(serialNumbers, function(serialNumber) {
            return { SerialNumber: serialNumber, Selected: false };
        });

        if (serialNumbers && angular.isArray(serialNumbers) && serialNumbers.length == 1) {
            this.onclickAllSerialNumbers();
            this.clickSubmit(''); //app.nonconformance.nclist');    
        }            
    } // end of constructor
    numberOfPages() {
        $log.info('number of pages called');
        return Math.ceil(this.serialNumberList.length / this.pageSize);
    }
    onclickAllSerialNumbers() {
        $log.info('Select All Numbers Onclick');
        var toggle = !this.allSelected;
        this.allSelected = toggle;
        this.allowSubmit = toggle;
        this.serialNumberList.forEach(function(element) {
            element.Selected = toggle;
        }, this);
    }
    clickCancel() {
        $log.info('Create NC Cancel Onclick');
        this.navigateToList();
    }
    clickSubmit(fromState) {
        $log.info('Create NC Cancel Onclick');
        if (this.allowSubmit) {  //mob 4/1/16 #32255: Create NC only if SN selected
            const selectedSerialNumbers = lodash.filter(
                this.serialNumberList,
                function (serialNumber) { return serialNumber.Selected });
            this.navigateToCreate(null, null, selectedSerialNumbers, null, fromState);
        }
    }
    clickSNSelected() {  //mob 4/1/16 #32255
        this.allowSubmit = this.serialNumberList.some(element => element.Selected);
    }
}

export default NcSerialNumbersAssignController;
