// LINT_TAG 39AE391184A27BA0021DEB90E970021525E22D9A2AE020DE7E7FD5E1B80E46EB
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