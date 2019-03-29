// LINT_TAG 5003CCFBF73A678098A778A63BF351946214D80645DFE443B3CACC62B662B114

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