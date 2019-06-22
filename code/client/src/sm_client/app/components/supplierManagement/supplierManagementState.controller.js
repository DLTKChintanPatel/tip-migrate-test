
'use strict';
import $log from 'hlog';
import SupplierManagementController from './supplierManagement.controller';

//This controller is used by the SupplierManagement directive.  It just passes the name toSupplierManagementController
//Place any required functionality for SupplierManagement state in SupplierManagementController, not here. 
class SuppplierMasterStateController extends SupplierManagementController{
      constructor(dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout){
        super('suppliermanagement', dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        // super.activate();        
    }    
}

export default SuppplierMasterStateController;