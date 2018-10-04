// LINT_TAG A9CA73D452E1F9DB336BB2C8D6AF5EDB57EC33766DB4EF3F4F6410F6395A365F
'use strict';
import WorkShiftController from './workShift.controller'

class WorkShiftStateController extends WorkShiftController {
    constructor(dataService, workShiftDomain, workShiftService, $state, $stateParams, $q, $scope, $timeout){
        super('workShift', workShiftService, dataService, $state, workShiftDomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default WorkShiftStateController;