'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class AuditAdministrationController extends ComponentController {
    constructor(name, dataService, auditadministrationdomain, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.auditadministrationdomain= auditadministrationdomain;
        $log.info('Audit Administration Constructor for[', name, ']');

    }
    

    moveToFirst(){
        if(this.auditadministrationdomain.commodityList && this.auditadministrationdomain.commodityList.length > 1){
            this.auditadministrationdomain.currentCommodityRecordIndex = 0;
            this.updateHeader(this.auditadministrationdomain.commodityList[this.auditadministrationdomain.currentCommodityRecordIndex]);
        }

    }
    moveToPrev(){
        if (this.auditadministrationdomain.commodityList && this.auditadministrationdomain.commodityList.length > 1 && this.auditadministrationdomain.currentCommodityRecordIndex > 0){
            this.auditadministrationdomain.currentCommodityRecordIndex--;  
            this.updateHeader(this.auditadministrationdomain.commodityList[this.auditadministrationdomain.currentCommodityRecordIndex]);              
        }
                       
    }
    moveToNext(){
        if (this.auditadministrationdomain.commodityList && this.auditadministrationdomain.commodityList.length > 1 && this.auditadministrationdomain.currentCommodityRecordIndex < this.auditadministrationdomain.commodityList.length-1){
            this.auditadministrationdomain.currentCommodityRecordIndex++;  
            this.updateHeader(this.auditadministrationdomain.commodityList[this.auditadministrationdomain.currentCommodityRecordIndex]);              
        }
            
    }
    moveToLast(){
        if(this.auditadministrationdomain.commodityList && this.auditadministrationdomain.commodityList.length > 1){
            this.auditadministrationdomain.currentCommodityRecordIndex = this.auditadministrationdomain.commodityList.length-1;
            this.updateHeader(this.auditadministrationdomain.commodityList[this.auditadministrationdomain.currentCommodityRecordIndex]); 
        }
    }

    updateHeader(rowData){
        if(rowData){
            this.commodityCode = rowData.commRefNum
            this.commCodeDesc = rowData.commDesc
            this.auditadministrationdomain.currentCommodityCodeData = rowData;
            this.scope.$broadcast('COMMODITY_CHANGED');
        }
    }
    
}

export default AuditAdministrationController;