'use strict';
import $log from 'hlog';
import SpecificCalibrationController from './specificCalibration.controller';

//This controller is used by the documentViewer directive.  It just passes the name to OperationToCommmonRelationrController
//Place any required functionality for OperationToCommmonRelation state in OperationToCommmonRelationController, not here. 
class SpecificCalibrationStateController extends SpecificCalibrationController{
      constructor(dataService, specificcalibrationdomain, specificcalibrationservice, $state, $stateParams, $q, $scope, $timeout){
        super('specificcalibration', dataService, specificcalibrationdomain, specificcalibrationservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();
    }
}

export default SpecificCalibrationStateController;