// LINT_TAG 6290D716D0298EF62CE3E448968D51E14D8355C0F35BD7C560BEC503BDE2AF09
'use strict';
import $log from 'hlog';
import PlanningApprovalTypeController from './planningApprovalType.controller';

class PlanningApprovalTypeStateController extends PlanningApprovalTypeController{
      constructor(dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $location, $timeout, planningApprovalTypeService, messageDialogBoxService){
        super('planningApprovalType', planningApprovalTypeService, dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
        this.domain = planningApprovalTypeDomain;
        this.domain.resetDomain();
    }   
    activate() {
        super.activate();        
    }
}

export default PlanningApprovalTypeStateController;