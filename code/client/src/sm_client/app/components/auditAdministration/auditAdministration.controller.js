'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class AuditAdministrationController extends ComponentController {
    constructor(name, dataService, auditadministrationdomain, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.auditadministrationdomain= auditadministrationdomain;
        $log.info('Audit Administration Constructor for[', name, ']');

    }
    

    // Commodity to Common Crit Rel
    moveToFirstCommodity(){
        if(this.auditadministrationdomain.commodityList && this.auditadministrationdomain.commodityList.length > 1){
            this.auditadministrationdomain.currentCommodityRecordIndex = 0;
            this.updateHeaderCommodity(this.auditadministrationdomain.commodityList[this.auditadministrationdomain.currentCommodityRecordIndex]);
        }

    }
    moveToPrevCommodity(){
        if (this.auditadministrationdomain.commodityList && this.auditadministrationdomain.commodityList.length > 1 && this.auditadministrationdomain.currentCommodityRecordIndex > 0){
            this.auditadministrationdomain.currentCommodityRecordIndex--;  
            this.updateHeaderCommodity(this.auditadministrationdomain.commodityList[this.auditadministrationdomain.currentCommodityRecordIndex]);              
        }
                       
    }
    moveToNextCommodity(){
        if (this.auditadministrationdomain.commodityList && this.auditadministrationdomain.commodityList.length > 1 && this.auditadministrationdomain.currentCommodityRecordIndex < this.auditadministrationdomain.commodityList.length-1){
            this.auditadministrationdomain.currentCommodityRecordIndex++;  
            this.updateHeaderCommodity(this.auditadministrationdomain.commodityList[this.auditadministrationdomain.currentCommodityRecordIndex]);              
        }
            
    }
    moveToLastCommodity(){
        if(this.auditadministrationdomain.commodityList && this.auditadministrationdomain.commodityList.length > 1){
            this.auditadministrationdomain.currentCommodityRecordIndex = this.auditadministrationdomain.commodityList.length-1;
            this.updateHeaderCommodity(this.auditadministrationdomain.commodityList[this.auditadministrationdomain.currentCommodityRecordIndex]); 
        }
    }

    updateHeaderCommodity(rowData){
        if(rowData){
            this.commodityCode = rowData.commRefNum
            this.commCodeDesc = rowData.commDesc
            this.auditadministrationdomain.currentCommodityCodeData = rowData;
            this.scope.$broadcast('COMMODITY_CHANGED');
        }
    }


    // Process to Common Crit Rel
    moveToFirstProcess(){
        if(this.auditadministrationdomain.processList && this.auditadministrationdomain.processList.length > 1){
            this.auditadministrationdomain.currentProcessRecordIndex = 0;
            this.updateHeaderProcess(this.auditadministrationdomain.processList[this.auditadministrationdomain.currentProcessRecordIndex]);
        }

    }
    moveToPrevProcess(){
        if (this.auditadministrationdomain.processList && this.auditadministrationdomain.processList.length > 1 && this.auditadministrationdomain.currentProcessRecordIndex > 0){
            this.auditadministrationdomain.currentProcessRecordIndex--;  
            this.updateHeaderProcess(this.auditadministrationdomain.processList[this.auditadministrationdomain.currentProcessRecordIndex]);              
        }
                       
    }
    moveToNextProcess(){
        if (this.auditadministrationdomain.processList && this.auditadministrationdomain.processList.length > 1 && this.auditadministrationdomain.currentProcessRecordIndex < this.auditadministrationdomain.processList.length-1){
            this.auditadministrationdomain.currentProcessRecordIndex++;  
            this.updateHeaderProcess(this.auditadministrationdomain.processList[this.auditadministrationdomain.currentProcessRecordIndex]);              
        }
            
    }
    moveToLastProcess(){
        if(this.auditadministrationdomain.processList && this.auditadministrationdomain.processList.length > 1){
            this.auditadministrationdomain.currentProcessRecordIndex = this.auditadministrationdomain.processList.length-1;
            this.updateHeaderProcess(this.auditadministrationdomain.processList[this.auditadministrationdomain.currentProcessRecordIndex]); 
        }
    }

    updateHeaderProcess(rowData){
        if(rowData){
            this.processCode = rowData.processCode
            this.procCodeDesc = rowData.processDesc
            this.auditadministrationdomain.currentProcessCodeData = rowData;
            this.scope.$broadcast('PROCESS_CHANGED');
        }
    }
    
}

export default AuditAdministrationController;