// LINT_TAG 1872C22A10162AC6A767883A621B75E1351CF3D58B253F9972294BFFABCDE26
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
