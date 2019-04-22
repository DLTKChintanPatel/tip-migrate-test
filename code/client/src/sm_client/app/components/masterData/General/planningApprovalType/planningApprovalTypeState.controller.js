// LINT_TAG 7DDAC64A23200729E8AD34FEFB96C66DCA5C9CA5FEECA6ECEB4C51F95D2C494A
'use strict';
import $log from 'hlog';
import PlanningApprovalTypeController from './planningApprovalType.controller';

class PlanningApprovalTypeStateController extends PlanningApprovalTypeController{
      constructor(dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $location, $timeout, planningApprovalTypeService, messageDialogBoxService){
        super('planningApprovalType', planningApprovalTypeService, dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default PlanningApprovalTypeStateController;