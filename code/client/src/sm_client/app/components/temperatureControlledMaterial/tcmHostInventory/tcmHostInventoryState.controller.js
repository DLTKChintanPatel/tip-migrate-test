// LINT_TAG 7E6724C796DF065B75624EDB85919BA66E4D9A915B38248675863DFCE776B6B3
'use strict';
import $log from 'hlog';
import TcmHostInventoryController from './tcmHostInventory.controller';

class TcmHostInventoryStateController extends TcmHostInventoryController {
    constructor(tcmHostInventoryService, tcmHostInventoryDomain, $timeout, messageDialogBoxService, dataService, $state, $q, $scope) {
        super('tcmHostInventory', tcmHostInventoryService, tcmHostInventoryDomain, $timeout, messageDialogBoxService, dataService, $state, $q, $scope);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default TcmHostInventoryStateController;