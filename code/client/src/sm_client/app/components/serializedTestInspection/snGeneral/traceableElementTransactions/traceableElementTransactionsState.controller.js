// LINT_TAG 249DFCD1447951D6E8A5A5794F7A099D13932E95D6C9BC41ECB6FAA39545C8F8
'use strict';
import $log from 'hlog';
import TraceableElementTransactionsController from './traceableElementTransactions.controller';

class TraceableElementTransactionsStateController extends TraceableElementTransactionsController{
      constructor(dataService, traceableelementtransactionsdomain,traceableelementtransactionsservice, $state, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain){
        super('traceableElementTransactions', dataService, traceableelementtransactionsdomain,traceableelementtransactionsservice, $state, $stateParams, $q, $scope, $timeout, $compile, shopfloorexecutiondomain);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default TraceableElementTransactionsStateController;
