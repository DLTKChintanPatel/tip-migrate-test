// LINT_TAG E248FD34E568EE68A4D49C61704335169D39FA21F1865C6A6D7CBF4624D72F6D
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