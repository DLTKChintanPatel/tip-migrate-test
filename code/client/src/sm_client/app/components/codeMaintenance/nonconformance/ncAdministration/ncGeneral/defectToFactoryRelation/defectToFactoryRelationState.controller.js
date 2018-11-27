// LINT_TAG 1ADF31AD9865FE24DBA9771235B0352FF123D62A42E235077CFA56386B8554B6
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