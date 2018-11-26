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