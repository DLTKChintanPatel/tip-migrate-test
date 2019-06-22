'use strict';
import $log from 'hlog';
import DefectToFactoryRelationController from './defectToFactoryRelation.controller';

class DefectToFactoryRelationStateController extends DefectToFactoryRelationController{
      constructor(dataService, defecttofactoryrelationdomain,defecttofactoryrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('defectToFactoryRelation', dataService, defecttofactoryrelationdomain,defecttofactoryrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default DefectToFactoryRelationStateController;