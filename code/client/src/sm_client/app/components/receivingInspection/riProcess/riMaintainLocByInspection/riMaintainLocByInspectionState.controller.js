// LINT_TAG 665BB85642A1A82442D154733CB1A72D45ED282159FC1D199F3CFA1EB3091C65
'use strict';
import $log from 'hlog';
import RiMaintainLocByInspectionController from './riMaintainLocByInspection.controller';

class RiMaintainLocByInspectionStateController extends RiMaintainLocByInspectionController {
    constructor(dataService, rimaintainlocbyinspectiondomain, rimaintainlocbyinspectionservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('rimaintainlocbyinspection', dataService, rimaintainlocbyinspectiondomain, rimaintainlocbyinspectionservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default RiMaintainLocByInspectionStateController;
