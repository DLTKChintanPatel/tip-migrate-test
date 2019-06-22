// LINT_TAG FCE4E7AA7AF1B82876E382EADBCF0D5DB9E5D9A26A197E42B7B418D0D8CAE978
'use strict';
import $log from 'hlog';
import TransactionLogController from './transactionLog.controller';

class TransactionLogStateController extends TransactionLogController{
      constructor(dataService, transactionlogdomain,transactionlogservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('transactionLogController', dataService, transactionlogdomain,transactionlogservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default TransactionLogStateController;