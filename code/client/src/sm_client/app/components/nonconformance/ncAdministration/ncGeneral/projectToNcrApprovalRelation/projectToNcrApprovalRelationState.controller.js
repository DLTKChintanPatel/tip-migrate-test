// LINT_TAG 72BAA4C9026714EA98D82BD2CEB6DA7A0D0D792CC33A6C5FCBF366082D1381D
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