// LINT_TAG D2B94398C6582C31BBD4263C7D07FE7D534F8575CA12859D1F8E30AC8AC473DB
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