// LINT_TAG 8AA3B68C6E7441C14651FECAD5D30E292397CC6E4FAA928E39D70A13DAB2B6C4
'use strict';
import RecordLockController from './recordLock.controller'

class RecordLockStateController extends RecordLockController {
    constructor(dataService, recordLockDomain, recordLockService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('recordlock', recordLockService, dataService, $state, recordLockDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default RecordLockStateController;