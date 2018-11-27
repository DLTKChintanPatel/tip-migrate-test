// LINT_TAG AA3FEA8B610DE3EA78355113A18B34490AD301394BFA1E737A4936716E8DCE05
'use strict';
import $log from 'hlog';
import DMTaskPlanTemplateController from './dmTaskPlanTemplate.controller';

class DMTaskPlanTemplateStateController extends DMTaskPlanTemplateController{
      constructor(dataService, dmtaskplantemplatedomain,dmtaskplantemplateservice, $state, $stateParams, $q, $scope, $timeout){
        super('dmTaskPlanTemplate', dataService, dmtaskplantemplatedomain,dmtaskplantemplateservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default DMTaskPlanTemplateStateController;