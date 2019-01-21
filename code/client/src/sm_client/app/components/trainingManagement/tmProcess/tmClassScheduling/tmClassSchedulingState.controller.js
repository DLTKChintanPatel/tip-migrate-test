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