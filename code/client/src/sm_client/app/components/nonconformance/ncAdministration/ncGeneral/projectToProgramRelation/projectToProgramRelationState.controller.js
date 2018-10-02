// LINT_TAG 31F2E8661F3056381DC64FF7BE86CED521751B5A8B6BA806D49818BBEF6061C1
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