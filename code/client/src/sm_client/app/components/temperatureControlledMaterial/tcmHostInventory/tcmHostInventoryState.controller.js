// LINT_TAG C2DAE5FEABCC14B9132EC138D6B3A4E361D9A655686295F2623EE07BD5156FA
'use strict';
import $log from 'hlog';
import TcmHostInventoryController from './tcmHostInventory.controller';

class TcmHostInventoryStateController extends TcmHostInventoryController {
    constructor(dataService, tcmHostInventoryDomain, tcmHostInventoryService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super('tcmHostInventory', tcmHostInventoryService, tcmHostInventoryDomain, $timeout, messageDialogBoxService, dataService, $state, $q, $scope);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default TcmHostInventoryStateController;