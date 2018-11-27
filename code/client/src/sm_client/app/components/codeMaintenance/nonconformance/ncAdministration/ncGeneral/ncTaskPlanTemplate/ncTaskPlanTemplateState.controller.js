// LINT_TAG 55AD2BB81F792C30BDDB5EB2AF27122A0CEE39D72038AFE8450A402152834558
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