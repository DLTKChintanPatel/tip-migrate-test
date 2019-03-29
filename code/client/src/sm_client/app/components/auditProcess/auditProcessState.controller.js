// LINT_TAG 9C19D26A0673148798C1A700CFE8E7CE4073E88065D2E176A05B39080A1E5EF1

'use strict';
import $log from 'hlog';
import AuditProcessController from './auditProcess.controller';

//This controller is used by the auditProcess directive.  It just passes the name to AuditProcessController
//Place any required functionality for AuditProcess state in AUditProcessController, not here. 
class AuditProcessStateController extends AuditProcessController{
      constructor(dataService, auditprocessdomain, auditprocessservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('auditprocess', dataService, auditprocessdomain,auditprocessservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default AuditProcessStateController;