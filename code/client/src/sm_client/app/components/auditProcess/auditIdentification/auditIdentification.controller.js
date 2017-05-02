'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';

class AuditIdentificationController extends AuditProcessController {
    constructor(auditIdentificationService, dataService, $state, $stateParams, $q, $scope) {
        super('auditIdentification', dataService, $state, $stateParams, $q, $scope);
        

    }
}

export default AuditIdentificationController;
