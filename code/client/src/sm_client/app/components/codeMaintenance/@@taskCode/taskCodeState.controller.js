// LINT_TAG 3B0571CF4DDBD97C72AF342AEA2E9DBE9681376F6E57C01620515574F92AA7C1
'use strict';
import TaskCodeController from './TaskCode.controller'

class TaskCodeStateController extends TaskCodeController {
    constructor(dataService, taskCodeDomain, taskCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('taskCode', taskCodeService, dataService, $state, taskCodeDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default TaskCodeStateController;