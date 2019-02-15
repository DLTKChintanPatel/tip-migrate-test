// LINT_TAG 9A66E2EF85299E7FBA2B19D1CCB5B4DA999F4B121EC6A2960DF4083A5893F222
'use strict';
import $log from 'hlog';
import DMTaskPlanTemplateController from './dmTaskPlanTemplate.controller';

class DMTaskPlanTemplateStateController extends DMTaskPlanTemplateController{
      constructor(dataService, dmTaskPlanTemplateService, $state, dmTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmTaskPlanTemplate', dmTaskPlanTemplateService, dataService, $state, dmTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default DMTaskPlanTemplateStateController;