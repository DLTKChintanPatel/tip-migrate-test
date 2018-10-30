// LINT_TAG BD5413EE4D54B18443141E79F057C685452A85FB6989F9BDB5D2C62923810435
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