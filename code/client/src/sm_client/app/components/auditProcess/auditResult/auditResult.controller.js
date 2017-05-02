'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';


class AuditResultController extends AuditProcessController {
    constructor(auditResultService, dataService, $state, $stateParams, $q, $scope) {
        super('auditResult', dataService, $state, $stateParams, $q, $scope);
        
    }   
    
     activate() {
        super.activate();
    }
}

export default AuditResultController;
