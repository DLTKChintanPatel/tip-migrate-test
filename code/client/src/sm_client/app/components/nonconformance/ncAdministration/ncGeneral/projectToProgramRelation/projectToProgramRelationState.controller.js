// LINT_TAG ABD1B2CF9B1BCEE103803D76CC36A4A85F8D3A6B44EB9205CC2A02662E2EA41A
'use strict';
import $log from 'hlog';
import ProjectToProgramRelationController from './projectToProgramRelation.controller';

class ProjectToProgramRelationStateController extends ProjectToProgramRelationController{
      constructor(dataService, projecttoprogramrelationdomain,projecttoprogramrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('projectToProgramRelation', dataService, projecttoprogramrelationdomain,projecttoprogramrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default ProjectToProgramRelationStateController;