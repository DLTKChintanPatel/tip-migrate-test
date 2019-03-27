// LINT_TAG 22CC8F86F8D497244273529B2DEEC84A90CE09BB26FA6EDD13FA209BCD94575D
'use strict';
import $log from 'hlog';
import SerialNumAssignmentsController from './serialNumAssignments.controller';

class SerialNumAssignmentsStateController extends SerialNumAssignmentsController{
      constructor(dataService, serialnumassignmentsdomain, serialnumassignmentsservice, $state, $stateParams, $q, $scope){
        super('serialNumAssignments', dataService, serialnumassignmentsdomain, serialnumassignmentsservice, $state, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }   
    
    activate() {
        super.activate();        
    }    
}

export default SerialNumAssignmentsStateController;
