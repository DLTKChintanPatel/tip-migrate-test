// LINT_TAG F838C080D3EE29C3C60B969B378F470FC025E7F24D7AC6B5477F7C87AEDDA7FA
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