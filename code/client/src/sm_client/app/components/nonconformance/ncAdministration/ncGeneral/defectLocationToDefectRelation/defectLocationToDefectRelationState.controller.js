// LINT_TAG E7CAB8C17D3EB24932BF2B35A5BC2456ADC9CAFD3EA5F7EEB262DE009315640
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