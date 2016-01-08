'use strict';
import $log from 'hlog';

class NcSerialNumbersAllocateCreateController {
    constructor($state, $stateParams) {
        this.name = 'ncSerialNumbersAllocateCreate';
        debugger;
        this.$state = $state;
        this.$stateParams = $stateParams;
        this.currentPage = 0;
        this.pageSize = 50;
        this.allSelected = false;
        this.ncCreateObj = this.$stateParams.ncCreateObj;        
        this.serialNumberList = this.ncCreateObj.ncSerial;
        this.ncSerialCreates = this.getAllSerialCreates();
        this.setUpSerialSelections();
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
        for (let i = 0; i < this.serialNumberList.length; i++) {
            if (!this.serialNumberList[i].Selected) {
                //add to selected list to create Noncon.
                for(let x = this.ncCreateObj.ncData.serialCreate.length-1; x >= 0; x--){
                    if(this.ncCreateObj.ncData.serialCreate[x].ncLetter == this.ncCreateObj.getLetterFromNumber(this.ncCreateObj.currentNumber)){
                        if(this.ncCreateObj.ncData.serialCreate[x].serialNumber == this.serialNumberList[i].SerialNumber){
                            this.ncCreateObj.ncData.serialCreate.splice(x,1);
                        }
                    }
                }
            }
            else{
                let found = false;
                for(let x = 0; x < this.ncCreateObj.ncData.serialCreate.length; x++){
                    if(this.ncCreateObj.ncData.serialCreate[x].ncLetter == this.ncCreateObj.getLetterFromNumber(this.ncCreateObj.currentNumber)){
                        if(this.ncCreateObj.ncData.serialCreate[x].serialNumber == this.serialNumberList[i].SerialNumber){
                            found = true;
                        }
                    }
                }
                if(!found){
                    this.ncCreateObj.ncData.serialCreate.push(
                    {
                        "ncsn":1,               "ncLetter": this.ncCreateObj.getLetterFromNumber(this.ncCreateObj.currentNumber),
                        "ncTransactSN":1,       "businessUnit": this.ncCreateObj.ncData.businessUnit,
                        "quantity":1,           "serialNumber": this.serialNumberList[i].SerialNumber
                    });

                }
            }
        }
        this.allocateDeallocateSerials();
        this.navigateToCreate(ncCreateObj, ncList, serialNumbers);
    }
    
    allocateDeallocateSerials(){
        this.ncCreateObj.ncData
    }
    
    getAllSerialCreates(){
        if(!this.ncCreateObj.ncData.serialCreate){
            return [];
        }
        var serialCreates = [];
        for(let i = 0; i < this.ncCreateObj.ncData.serialCreate.length; i++){
            if(this.ncCreateObj.ncData.serialCreate[i].ncLetter == this.ncCreateObj.getLetterFromNumber(this.ncCreateObj.currentNumber)){
                serialCreates.push(this.ncCreateObj.ncData.serialCreate[i])
            }
        }
        return serialCreates;
    }
    
    setUpSerialSelections(){
        if(this.serialNumberList && this.serialNumberList.length > 0){
            for(let i = 0; i < this.serialNumberList.length; i++){
                let selected = false;
                for(let x = 0; x < this.ncSerialCreates.length; x++){
                    if(this.ncSerialCreates[x].serialNumber == this.serialNumberList[i].SerialNumber){
                        selected = true;
                    }
                }
                this.serialNumberList[i].Selected = selected;
            }
        }
    }
}


export default NcSerialNumbersAllocateCreateController;
