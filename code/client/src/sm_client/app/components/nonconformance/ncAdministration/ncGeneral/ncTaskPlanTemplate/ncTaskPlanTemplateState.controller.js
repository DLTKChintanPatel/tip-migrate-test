'use strict';
import $log from 'hlog';
import NcTaskPlanTemplateController from './ncTaskPlanTemplate.controller';

class NcTaskPlanTemplateStateController extends NcTaskPlanTemplateController{
      constructor(dataService, nctaskplantemplatedomain,nctaskplantemplateservice, $state, $stateParams, $q, $scope, $timeout){
        super('ncTaskPlanTemplate', dataService, nctaskplantemplatedomain,nctaskplantemplateservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default NcTaskPlanTemplateStateController;