out// LINT_TAG DA2A3B0931880F1FB42C2A075BB75BB1EAD9658BC1C0373ABD0CEC6A0C48993
'use strict';
import CheckInTransactionController from './checkInTransaction.controller'

class CheckInTransactionStateController extends CheckInTransactionController {
    constructor(dataService, checkInTransactionDomain, checkInTransactionService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('checkInTransaction', checkInTransactionService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope,$timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default CheckInTransactionStateController;