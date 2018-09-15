// LINT_TAG 51BC7F4D7A0D2E950FF3EF75ECEF4A9F7472A441896FE9483151E7BA0408C122
'use strict';
import $log from 'hlog';
import ItemMasterController from './itemMaster.controller';

//This controller is used by the itemMaster directive.  It just passes the name to itemMasterController
//Place any required functionality for itemMaster state in documentViewerController, not here. 
class ItemMasterStateController extends ItemMasterController{
      constructor(dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout){
        super('itemmaster', dataService, itemmasterdomain, itemMasterService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default ItemMasterStateController;