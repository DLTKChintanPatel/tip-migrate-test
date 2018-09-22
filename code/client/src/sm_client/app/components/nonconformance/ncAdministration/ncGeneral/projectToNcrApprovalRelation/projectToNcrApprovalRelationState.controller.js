// LINT_TAG 3B0E74E750C2674C888A2D0E7DB112D12AE37D4A2E6AE0D5C295D052FCD0944A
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