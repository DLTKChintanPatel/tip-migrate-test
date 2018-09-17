// LINT_TAG 94128525D24AD7DE91F97705D04A48DFFC9146DF493DE32FB38337CF4A651A79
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