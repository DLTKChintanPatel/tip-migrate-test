// LINT_TAG 1A7C6E4B2343CDF834E9F407B74546CC06D99B61EAD913364079CF308D5560D8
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