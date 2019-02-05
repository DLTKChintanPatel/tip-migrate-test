// LINT_TAG F29177A3DBBE25A05758E0928AD299C50918DFE3A7C0D570318D92751C136E3C
'use strict';
import $log from 'hlog';
import TransactionLogController from '../transactionLog.controller'

class TransactionLogQueryController extends TransactionLogController {
    constructor(dataService, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("transactionLogQuery",dataService, $state, $stateParams, $q, $scope, messageDialogBoxService)
        this.scope = $scope;
        let self = this;

    }

    clearQuery(){
        $log.info( 'clearQuery' );
        this.domain.queryData = {};
    }
}

export default TransactionLogQueryController;
