'use strict';
import $log from 'hlog';
import AuditAdministrationController from './auditAdministration.controller';

//This controller is used by the correctiveAction directive.  It just passes the name to correctiveActionController
//Place any required functionality for correctiveAction state in correctiveActionController, not here. 
class AuditAdminstrationStateController extends AuditAdministrationController{
      constructor(dataService, auditadministrationdomain, $state, $stateParams, $q, $scope, $timeout){
        super('auditadministration', dataService, auditadministrationdomain, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default AuditAdminstrationStateController;