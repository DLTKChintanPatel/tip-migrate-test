// LINT_TAG 7DDAC64A23200729E8AD34FEFB96C66DCA5C9CA5FEECA6ECEB4C51F95D2C494A
'use strict';
import $log from 'hlog';
import ProgramToPlanApprovalRelationController from './programToPlanApprovalRelation.controller';

class ProgramToPlanApprovalRelationStateController extends ProgramToPlanApprovalRelationController{
      constructor(dataService, $state, programToPlanApprovalRelationDomain, $stateParams, $q, $scope, $location, $timeout, programToPlanApprovalRelationService, messageDialogBoxService){
        super('programToPlanApprovalRelation', programToPlanApprovalRelationService, dataService, $state, programToPlanApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default ProgramToPlanApprovalRelationStateController;