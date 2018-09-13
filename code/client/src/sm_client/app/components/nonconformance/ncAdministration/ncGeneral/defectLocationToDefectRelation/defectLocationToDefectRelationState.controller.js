'use strict';
import $log from 'hlog';
import DefectLocationToDefectRelationController from './defectLocationToDefectRelation.controller';

class DefectLocationToDefectRelationStateController extends DefectLocationToDefectRelationController{
      constructor(dataService, defectlocationtodefectrelationdomain,defectlocationtodefectrelationservice, $state, $stateParams, $q, $scope, $timeout){
        super('defectLocationToDefectRelation', dataService, defectlocationtodefectrelationdomain,defectlocationtodefectrelationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default DefectLocationToDefectRelationStateController;