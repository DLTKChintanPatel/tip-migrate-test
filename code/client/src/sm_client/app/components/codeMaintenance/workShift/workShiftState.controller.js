// LINT_TAG 29C729691EB847D493FD3B1912C6DDE8CE36EB6EFF59FAA43B5494F3F0492ACF
'use strict';
import WorkShiftController from './workShift.controller'

class WorkShiftStateController extends WorkShiftController {
    constructor(dataService, workShiftDomain, workShiftService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('workShift', workShiftService, dataService, $state, workShiftDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default WorkShiftStateController;