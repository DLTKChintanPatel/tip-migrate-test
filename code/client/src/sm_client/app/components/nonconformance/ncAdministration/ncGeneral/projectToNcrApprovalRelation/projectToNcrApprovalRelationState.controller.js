// LINT_TAG 1E3450812CBF140A5A1026C7728DBB8C05CE7BB20E9E460074B255E288965A84
'use strict';
import $log from 'hlog';
import ProjectToNcrApprovalRelationController from './projectToNcrApprovalRelation.controller';

class ProjectToNcrApprovalRelationStateController extends ProjectToNcrApprovalRelationController{
      constructor(dataService, projecttoncrapprovalrelationdomain,projecttoncrapprovalrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('projectToNcrApprovalRelation', dataService, projecttoncrapprovalrelationdomain,projecttoncrapprovalrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default ProjectToNcrApprovalRelationStateController;