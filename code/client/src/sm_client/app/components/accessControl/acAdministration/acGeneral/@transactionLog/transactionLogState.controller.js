// LINT_TAG 84709C933A12007A4BD65163A0C34860C7EC0CB9C0143E59090AB53315EA966B
'use strict';
import TransactionLogController from './transactionLog.controller'

class TransactionLogStateController extends TransactionLogController {
    constructor(dataService, transactionLogDomain, transactionLogService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('transactionLog', transactionLogService, dataService, $state, transactionLogDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
} 

export default TransactionLogStateController;