// LINT_TAG A1807B98E0324E7823B816139BB93615B548FD0BAB469F9324E178BBE58014B
'use strict';
import $log from 'hlog';
import TcmHostInventoryController from './tcmHostInventory.controller';

class TcmHostInventoryStateController extends TcmHostInventoryController{
      constructor(dataService, tcmHostInventoryDomain, tcmHostInventoryService, $state, $q, $scope, $timeout, messageDialogBoxService){
        super('tcmHostInventory',tcmHostInventoryService, tcmHostInventoryDomain, $timeout, messageDialogBoxService, dataService, $state, $q, $scope);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default TcmHostInventoryStateController;