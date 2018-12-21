// LINT_TAG 309C281CA97CB807FDAB6B3CECB5CDBC911F64F016A0F259BB0919634A08BA24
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