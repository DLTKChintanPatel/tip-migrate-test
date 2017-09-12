'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';

class SupplierCommAdminController extends SupplierManagementController{
    constructor(supplierCommAdminService, dataService, $state, suppliermanagementdomain, $stateParams, $q, $scope, $location) {
        super('supplierCommAdmin', dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $location);
        this.domain = suppliermanagementdomain;        
        this.dataService = dataService;   
        this.parent = SupplierManagementController;
        this.supplierCommAdminService = supplierCommAdminService;   
        this.vari = this.dataService.returnLanguage();  
        this.supplier = "";
        this.canumber = "";
        this.refNumber = "";
        this.docTypes = ""      
        this.sqmData = [];
        this.lineRemarks = "";
        this.gridContainer = 'gridContainer';
        this.gridConfig = this.listGridConfig();
        this.gridcanedit = false;
        
        this.delimiter = this.supplierCommAdminService.getDelimiter();

        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.supplierCommAdminService.getGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }

        gridConfig['onSelectionChanged'] = (e) => {    
            $log.info('onSelectionChanged', e);
            this.getItemSpecificRemarks(rowIdentifier);
        }
        return gridConfig;   
    }

    getItemSpecificRemarks(mtsn){
        let params = this.getParamBase();
        params.mtsn = mtsn;
        this.lineRemarks = this.supplierCommAdminService.getSpecificRemarks(params)
           .then(data => {
               $log.info('Received: ', data);
               if (data.message) {
                   this.$state.go('error', { data: data.message });                    
               }
               this.lineRemarks = data.memo;
               $log.info('RESULTS: ', this.lineRemarks);
           });
    }

    applyFilters(){
        let params = this.getParamBase();

        if (this.supplier.length > 2){
            params.supplierList = this.supplier.split(this.delimiter);
        }
        if (this.canumber.length > 2){
            params.caNumberList = this.canumber.split(this.delimiter);
        }
        if (this.refNumber.length > 2){
            params.refNumberList = this.refNumber.split(this.delimiter);
        }
        if (this.docTypes.length > 2){
            params.docTypeLIst = this.docTypes.split(this.delimiter);
        }

        this.sqmData = this.supplierCommAdminService.getSQMData(params)
        /*   .then(data => {
               $log.info('Received: ', data);
               if (data.message) {
                   this.$state.go('error', { data: data.message });                    
               }
               this.sqmData = data.sqmData;
               $log.info('RESULTS: ', this.sqmData);
           })*/;
    }

    clearFilters(){
        this.supplier = "";
        this.canumber = "";
        this.refNumber = "";
        this.docTypes = ""      
        this.sqmData = [];
    }

    getParamBase(){
        let userData = this.dataService.getUser().getUserData();
        return {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit,
                "supplierList" : [],
                "caNumberList" : [],
                "refNumberList": [],
                "docTypeLIst" : []
        } 
    }
    
}

export default SupplierCommAdminController;
