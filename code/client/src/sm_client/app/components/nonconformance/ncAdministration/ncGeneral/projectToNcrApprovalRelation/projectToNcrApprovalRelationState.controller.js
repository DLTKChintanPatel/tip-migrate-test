// LINT_TAG 194DE323B39F62F4509400D0CCE6C340244DA52501A74DA516326DAFEB0E7A66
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