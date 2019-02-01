// LINT_TAG 1872C22A10162AC6A767883A621B75E1351CF3D58B253F9972294BFFABCDE26
'use strict';
import $log from 'hlog';
import CaTaskPlanTemplateController from './caTaskPlanTemplate.controller';

class CaTaskPlanTemplateStateController extends CaTaskPlanTemplateController{
      constructor(dataService, cataskplantemplatedomain,cataskplantemplateservice, $state, $stateParams, $q, $scope, $timeout){
        super('caTaskPlanTemplate', dataService, cataskplantemplatedomain,cataskplantemplateservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default CaTaskPlanTemplateStateController;
