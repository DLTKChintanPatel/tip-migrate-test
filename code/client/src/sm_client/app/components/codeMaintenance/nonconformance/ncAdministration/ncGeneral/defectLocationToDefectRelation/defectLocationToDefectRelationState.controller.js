// LINT_TAG 3EAC1EBC4CE1E4C3426F2A0AE9436FA0C69E859EAF330A56CD7AD3F926CAF81C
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