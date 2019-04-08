// LINT_TAG A1807B98E0324E7823B816139BB93615B548FD0BAB469F9324E178BBE58014B
'use strict';
import $log from 'hlog';
import ViewTransactionsController from './viewTransactions.controller';

//This controller is used by the viewTransactions directive.  It just passes the name to ViewTransactionsController
//Place any required functionality for viewTransactions state in ViewTransactionsController, not here. 
class ViewTransactionsStateController extends ViewTransactionsController{
      constructor(dataService, viewtransactionsdomain, viewtransactionsservice, $state, $stateParams, $q, $scope, $timeout){
        super('viewtransactions', dataService, viewtransactionsdomain, viewtransactionsservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default ViewTransactionsStateController;