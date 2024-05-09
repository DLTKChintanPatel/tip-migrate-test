'use strict';
import $log from 'src/client/hiram-logger.js';
import NonConformanceController from '../nonconformance.controller';
const REST = new WeakMap();

class NcSerialNumbersAllocateCreateController extends NonConformanceController {
    constructor(dataService, $state, $q, $stateParams, ncdomain, $scope) {
        super('ncSerialNumbersAllocateCreate', dataService, $state, $q, $scope);
        REST.set(this, dataService);  
        this.dataService = dataService; 
        this.$state = $state;
        this.$stateParams = $stateParams;
        this.currentPage = 0;
        this.pageSize = 50;
        this.allSelected = false;
        this.allowSubmit = false;        
        this.ncCreateObj = this.$stateParams.ncCreateObj;
        this.serialNumberList = this.ncCreateObj.ncSerial;
        super.activate();
        this.setUpSerialSelections();
        this.clickSNSelected();  //Set allowsubmit after selected serials have been highlighted. 
		super.activate();
        this.vari = REST.get(this).returnLanguage();
        var self = this;
        $scope.$parent.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        }); 
        // console.log(this.vari[0]); 
    } // end of constructor
    
    numberOfPages() {
        $log.info('number of pages called');
        return Math.ceil(this.serialNumberList.length / this.pageSize);
    }
    onclickAllSerialNumbers() {
        $log.info('Select All Numbers Onclick');
        this.allSelected = !this.allSelected;
        this.allowSubmit = this.allSelected;        
        this.serialNumberList.forEach(function(element) {
            element.Selected = this.allSelected;
        }, this);
    }
    clickSNSelected() {  //jpc 4/4/16 #32255
        this.allowSubmit = this.serialNumberList.some(element => element.Selected);
    }    
    onclickCancel() {
        $log.info('Cancel Onclick');
        this.navigateToCreate(this.ncCreateObj, null, this.ncCreateObj.ncSerial, null);
    }
    onclickCreateNC(selecteditems) {
        $log.info('Create SN Onclick');
        if (this.allowSubmit) {  //jpc 4/4/16 #32255: Create NC only if SN selected
            for (let i = 0; i < this.serialNumberList.length; i++) {
                if (!this.serialNumberList[i].Selected) {
                    //add to selected list to create Noncon.
                    if (this.ncCreateObj.ncData.serialCreate) {
                        for (let x = this.ncCreateObj.ncData.serialCreate.length - 1; x >= 0; x--) {
                            if (this.ncCreateObj.ncData.serialCreate[x].ncLetter == this.ncCreateObj.getLetterFromNumber(this.ncCreateObj.currentNumber)) {
                                if (this.ncCreateObj.ncData.serialCreate[x].serialNumber == this.serialNumberList[i].SerialNumber) {
                                    this.ncCreateObj.ncData.serialCreate.splice(x, 1);
                                    let index = this.ncCreateObj.getNCLineIndex(this.ncCreateObj.getLetterFromNumber(this.ncCreateObj.currentNumber));
                                    if (index >= 0) {
                                        for (let y = this.ncCreateObj.ncData.ncline[index].serials.length - 1; y >= 0; y--) {
                                            if (this.ncCreateObj.ncData.ncline[index].serials[y] === this.serialNumberList[i].SerialNumber) {
                                                this.ncCreateObj.ncData.ncline[index].serials.splice(y, 1);
                                                this.ncCreateObj.ncLineItem.serials.splice(y, 1);
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                } else {
                    let found = false;
                    if (this.ncCreateObj.ncData.serialCreate) {
                        for (let x = 0; x < this.ncCreateObj.ncData.serialCreate.length; x++) {
                            if (this.ncCreateObj.ncData.serialCreate[x].ncLetter == this.ncCreateObj.getLetterFromNumber(this.ncCreateObj.currentNumber)) {
                                if (this.ncCreateObj.ncData.serialCreate[x].serialNumber == this.serialNumberList[i].SerialNumber) {
                                    found = true;
                                }
                            }
                        }
                    }
                    if (!found) {
                        let transactSN = -1;
                        for (let x = 0; x < this.ncCreateObj.ncData.serialMaster.length; x++) {
                            if (this.ncCreateObj.ncData.serialMaster[x].serialNumber == this.serialNumberList[i].SerialNumber) {
                                transactSN = this.ncCreateObj.ncData.serialMaster[x].transactSn;
                            }
                        }
                        this.ncCreateObj.ncData.serialCreate.push(
                        {
                            "ncsn": 1,
                            "ncLetter": this.ncCreateObj.getLetterFromNumber(this.ncCreateObj.currentNumber),
                            "ncTransactSN": transactSN,
                            "businessUnit": this.ncCreateObj.ncData.businessUnit,
                            "quantity": 1,
                            "serialNumber": this.serialNumberList[i].SerialNumber
                        });
                        let index = this.ncCreateObj.getNCLineIndex(this.ncCreateObj.getLetterFromNumber(this.ncCreateObj.currentNumber));
                        if (index >= 0) {
                            this.ncCreateObj.ncData.ncline[index].serials.push(this.serialNumberList[i].SerialNumber);
                            this.ncCreateObj.ncLineItem.serials.push(this.serialNumberList[i].SerialNumber);
                        }
                    }
                }
            }
            this.ncCreateObj.updateNCValues();
            this.navigateToCreate(this.ncCreateObj, null, this.ncCreateObj.ncSerial, null);
        }
    }
    setUpSerialSelections() {
        if (this.serialNumberList && this.serialNumberList.length > 0) {
            for (let i = 0; i < this.serialNumberList.length; i++) {
                let selected = false;
                if (this.ncCreateObj.ncData.serialCreate) {
                    for (let x = 0; x < this.ncCreateObj.ncData.serialCreate.length; x++) {
                        if (this.ncCreateObj.ncData.serialCreate[x].ncLetter == this.ncCreateObj.getLetterFromNumber(this.ncCreateObj.currentNumber)
                            && this.ncCreateObj.ncData.serialCreate[x].serialNumber == this.serialNumberList[i].SerialNumber) {
                            selected = true;
                        }
                    }
                }
                this.serialNumberList[i].Selected = selected;
            }
        }
    }
}


export default NcSerialNumbersAllocateCreateController;
