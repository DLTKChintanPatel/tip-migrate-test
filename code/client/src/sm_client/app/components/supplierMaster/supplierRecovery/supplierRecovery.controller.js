'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';

class SupplierRecoveryController extends SupplierMasterController{
    constructor(supplierRecoveryService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location) {
        super('supplierRecovery', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location);
        this.domain = suppliermasterdomain;        
        this.dataService = dataService;   
        this.parent = SupplierMasterController;
        this.supplierRecoveryService = supplierRecoveryService;   
        this.vari = this.dataService.returnLanguage();  
        this.supplier = "";
        this.canumber = "";
        this.refNumber = "";
        this.docTypes = ""      
        this.sqmData = [];
        this.gridContainer = 'gridContainer';
        this.gridConfig = this.listGridConfig();
        this.gridcanedit = false;
        
        $scope.$on('UPDATE_LANG',function(event,arg){
            this.vari = this.dataService.returnLanguage();
        });          
                          
    }

    listGridConfig(){
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.supplierRecoveryService.getGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onContentReady'] = (e) => {    
            $log.info('onContentReady', e);         
        }

        return gridConfig;   
    }

    getSupplierInfo(suppliers){
        let params = this.getParamBase();
        params.supplierList = this.suppliers;
        this.sqmData = this.supplierRecoveryService.getSupplierData(params)
        /*   .then(data => {
               $log.info('Received: ', data);
               if (data.message) {
                   this.$state.go('error', { data: data.message });                    
               }
               this.sqmData = data.amTypes;
               $log.info('RESULTS: ', this.sqmData);
           })*/;
    }

    getParamBase(){
        let userData = this.dataService.getUser().getUserData();
        return {
                "loginId" : userData.loginId,
                "businessUnit" : userData.businessUnit,
        } 
    }
    
}

export default SupplierRecoveryController;
