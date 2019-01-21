// LINT_TAG 3F4F8C3ACB2C8174D0FE910F4BA4895DF0A84390863ACE632367A6A749253836
'use strict';
import $log from 'hlog';
import TmClassSchedulingController from './tmClassScheduling.controller';

//This controller is used by the tmClassScheduling directive.  It just passes the name to TmClassSchedulingController
//Place any required functionality for tmClassScheduling state in TmClassSchedulingController, not here. 
class TmClassSchedulingStateController extends TmClassSchedulingController{
      constructor(dataService, tmclassschedulingdomain, tmclassschedulingservice, $state, $stateParams, $q, $scope, $timeout){
        super('tmclassscheduling', dataService, tmclassschedulingdomain, tmclassschedulingservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default TmClassSchedulingStateController;