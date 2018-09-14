// LINT_TAG 24BE0B994BA1A73EE2452FA016C8A9DFEADEC230A7359CFF15B03536C4F7242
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