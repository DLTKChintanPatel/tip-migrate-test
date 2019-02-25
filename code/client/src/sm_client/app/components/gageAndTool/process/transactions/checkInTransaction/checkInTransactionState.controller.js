// LINT_TAG 83AA71AC4AB158C585475B117F55C36D3F42E0FA5501996F69F940CCC24FEC0D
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