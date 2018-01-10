'use strict';
import $log from 'hlog';
import AuditSchedulingController from './auditScheduling.controller';

//This controller is used by the auditScheduling directive.  It just passes the name to AuditSchedulingController
//Place any required functionality for AuditScheduling state in AUditSchedulingController, not here. 
class AuditSchedulingStateController extends AuditSchedulingController{
      constructor(dataService, auditschedulingdomain, $state, $stateParams, $q, $scope, $timeout){
        super('auditscheduling', dataService, auditschedulingdomain, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default AuditSchedulingStateController;