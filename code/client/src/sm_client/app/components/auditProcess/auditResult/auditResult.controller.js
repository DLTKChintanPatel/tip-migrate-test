'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';


class AuditResultController extends AuditProcessController {
    constructor(auditResultService, dataService, $state, $stateParams, $q, $scope) {
        super('auditResult', dataService, $state, $stateParams, $q, $scope);

        $("#auditIdentification").removeClass("active");
        $("#auditList").removeClass("active");
        $("#auditResults").addClass("active");
        
    }   
    
     activate() {
        super.activate();
    }
}

export default AuditResultController;
