
'use strict';
import $log from 'hlog';
import AuditProcessController from './auditProcess.controller';

//This controller is used by the auditProcess directive.  It just passes the name to AuditProcessController
//Place any required functionality for AuditProcess state in AUditProcessController, not here. 
class AuditProcessStateController extends AuditProcessController{
      constructor(dataService, auditprocessdomain, $state, $stateParams, $q, $scope){
        super('auditprocess', dataService, auditprocessdomain, $state, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default AuditProcessStateController;