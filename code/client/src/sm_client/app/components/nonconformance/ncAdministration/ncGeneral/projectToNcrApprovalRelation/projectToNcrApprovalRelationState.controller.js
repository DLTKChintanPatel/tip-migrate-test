// LINT_TAG FCE9C1E16942B41CCE8532E6FA34172607AB91025B65278B3C8DE0409A3E4505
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