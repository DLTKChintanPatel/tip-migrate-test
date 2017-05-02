'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';

//31168: View Traceable Configuration screen
class AuditResultController extends AuditProcessController {
    constructor(auditResultService, dataService, $state, $stateParams, $q, $scope) {
        super('auditResult', dataService, $state, $stateParams, $q, $scope);
        
    }   
    
}

export default AuditResultController;
