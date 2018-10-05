// LINT_TAG E567149E2B441446E1B5E00F9328CA64968C9ED233D16C931ECD1677E9F3CAE8
'use strict';
import RecordLockController from './recordLock.controller'

class RecordLockStateController extends RecordLockController {
    constructor(dataService, recordLockDomain, recordLockService, $state, $stateParams, $q, $scope, $timeout){
        super('recordlock', recordLockService, dataService, $state, recordLockDomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default RecordLockStateController;