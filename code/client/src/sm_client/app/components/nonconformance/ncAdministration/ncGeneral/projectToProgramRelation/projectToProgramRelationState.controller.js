// LINT_TAG B34CAB5E2870FE063EFB32CFFA293ED2E2B2B4B23599EDF8E58A381FF61008F9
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