// LINT_TAG 114CAE240A21A75DFE4447BFA7D9050EC3E541440C56BDABE89F506A0F308694
'use strict';
import $log from 'hlog';
import FMETaskPlanTemplateController from './fmeTaskPlanTemplate.controller';

class FMETaskPlanTemplateStateController extends FMETaskPlanTemplateController {
    constructor(dataService, fmeTaskPlanTemplateService, $state, fmeTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('fmeTaskPlanTemplate', fmeTaskPlanTemplateService, dataService, $state, fmeTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }
    activate() {
        super.activate();
    }
}

export default FMETaskPlanTemplateStateController;