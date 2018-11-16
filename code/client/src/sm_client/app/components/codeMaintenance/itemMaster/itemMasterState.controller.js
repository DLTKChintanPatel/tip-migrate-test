// LINT_TAG 7CB2DE8920C3B1B4CBC298ED342CF651D9E809C8CEC492C551A4B7DECC3088C9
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