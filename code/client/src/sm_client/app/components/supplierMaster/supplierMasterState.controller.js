
'use strict';
import $log from 'hlog';
import SupplierMasterController from './supplierMaster.controller';

//This controller is used by the SupplierMaster directive.  It just passes the name toSupplierMasterController
//Place any required functionality for SupplierMaster state in SupplierMasterController, not here. 
class SuppplierMasterStateController extends SupplierMasterController{
      constructor(dataService, suppliermasterdomain, $state, $stateParams, $q, $scope){
        super('suppliermaster', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default SuppplierMasterStateController;