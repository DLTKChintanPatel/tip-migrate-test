'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class SupplierRecoveryController extends SupplierManagementController{
    constructor(supplierRecoveryService, dataService, $state, suppliermanagementdomain, suppliermasterdomain, $stateParams, $q, $scope, $location) {
        super('supplierRecovery', dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $location);
        this.domain = suppliermanagementdomain;        
        this.supplierMasterDomain = suppliermasterdomain;     
        this.currentState = $state.current.name;   
        this.dataService = dataService;   
        this.parent = SupplierManagementController;
        this.supplierRecoveryService = supplierRecoveryService;   
        this.vari = this.dataService.returnLanguage();  
        this.supplier = "";
        this.canumber = "";
        this.refNumber = "";
        this.docTypes = ""      
        this.sqmData = [];
        this.lineRemarks = "";
        this.gridContainer = this.enums.SUPPLIER_RECOVERY_GRID_CONTAINER;
        this.supplierRecoveryListGenericName = this.enums.SUPPLIER_RECOVERY_GRID_GENERIC_NAME;
        this.gridConfig = this.listGridConfig();
        this.gridcanedit = false;   
        this.delimiter = this.supplierRecoveryService.getDelimiter();       

        //If user open screen from supplier master then hide header and query fields
        if(this.currentState === "app.suppliermaster.smsupplierrecovery"){
            this.isFromSupplierMaster = true;
            this.createParamsAndLoadData();
        }else{
            this.isFromSupplierMaster = false;
        }
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.supplierRecoveryService.getGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e); 
            this.gridInstance = e.component;
            e.component.selectRowsByIndexes(0);        
        }
        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            if(e.selectedRowsData.length){
                this.currentIndex = this.sqmData.indexOf(e.selectedRowsData[0]);
                this.getItemSpecificRemarks(e.selectedRowsData[0].itemMtsn);
            }
        }
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.supplierRecoveryListGenericName);                                                    
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.supplierRecoveryListGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;   
    }

    getItemSpecificRemarks(mtsn){
        let params = this.getParamBase();
        params.mtsn = mtsn;
        this.lineRemarks = '';
        this.supplierRecoveryService.getSpecificRemarks(params)
           .then(data => {
               $log.info('Received: ', data);
               if (data.message) {
                   this.$state.go('error', { data: data.message });                    
               }
               this.lineRemarks = data.text;
               $log.info('RESULTS: ', this.lineRemarks);
           });
    }

    applyFilters(){
        let params = this.getParamBase();
        if (this.supplier.length > 2){
            params.supplierList = this.supplier.split(this.delimiter).map((item)=>item.trim());
        }
        if (this.canumber.length > 2){
            params.caNumberList = this.canumber.split(this.delimiter).map((item)=>item.trim());
        }
        if (this.refNumber.length > 2){
            params.referenceDocumentList = this.refNumber.split(this.delimiter).map((item)=>item.trim());
        }
        if (this.docTypes.length > 2){
            params.docTypeLIst = this.docTypes.split(this.delimiter).map((item)=>item.trim());
        }

        this.sqmData = this.supplierRecoveryService.getSQMData(params)
           .then(data => {
               $log.info('Received: ', data);
               if (data.message) {
                   this.$state.go('error', { data: data.message });                    
               }
               this.sqmData = data.supplierRecovery;
           });
    }

    createParamsAndLoadData() {
        let params = this.getParamBase();
        let smRecord = this.supplierMasterDomain.getSmRecord();
        if(smRecord && smRecord.supplier){
            params.supplierList = [smRecord.supplier];   
            this.loadData(params);            
        }
    }

    loadData(params){
        this.sqmData = this.supplierRecoveryService.getSQMData(params)
        .then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.$state.go('error', { data: data.message });                    
            }
            this.sqmData = data.supplierRecovery;
        });
    }

    clearFilters(){
        this.supplier = "";
        this.canumber = "";
        this.refNumber = "";
        this.docTypes = ""      
        //Not sure if we need to clear the grid on clearing filter
        //this.sqmData = [];
    }

    getParamBase(){
        let userData = this.dataService.getUser().getUserData();
        return {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit,
                "supplierList" : [],
                "caNumberList" : [],
                "referenceDocumentList": [],
                "docTypeLIst" : []
        } 
    }

    clickPrevious() {
        $log.info('clickPrevious');
        if (this.currentIndex <= 0) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(--this.currentIndex);
    }
    
    clickNext() {
        $log.info('clickNext');
        if (this.currentIndex < 0 || this.currentIndex >= (this.sqmData.length-1)) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(++this.currentIndex);
    }
    
    clickFirst() {
        $log.info('clickFirst');
        if (this.currentIndex <= 0) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(0);     
    }

    clickLast() {
        $log.info('clickLast');
        if (this.currentIndex < 0 || this.currentIndex == (this.sqmData.length-1)) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(this.sqmData.length-1);     
    }
    
}

export default SupplierRecoveryController;
