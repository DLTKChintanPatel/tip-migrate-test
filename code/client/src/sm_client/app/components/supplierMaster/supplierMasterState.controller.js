'use strict';
import $log from 'hlog';
import SupplierMasterController from './supplierMaster.controller';

//This controller is used by the supplierMaster directive.  It just passes the name to supplierMasterController
//Place any required functionality for supplierMaster state in supplierMasterController, not here. 
class SupplierMasterStateController extends SupplierMasterController{
      constructor(dataService, suppliermasterdomain, $state, $stateParams, $q, $scope){
        super('suppliermaster', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default SupplierMasterStateController;
