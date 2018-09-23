// LINT_TAG 629C76B5C34BD262178265AFD2CD3D05F01DCFD8984A3C552403E40DF1868AF3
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