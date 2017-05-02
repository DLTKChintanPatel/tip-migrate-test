'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';

class AuditIdentificationController extends AuditProcessController {
    constructor(auditIdentificationService, dataService, $state, $stateParams, $q, $scope) {
        super('auditIdentification', dataService, $state, $stateParams, $q, $scope);
        
        $("#auditList").removeClass("active");
        $("#auditIdentification").addClass("active");
         $("#auditIdentification").addClass("active");
    }
}

export default AuditIdentificationController;
