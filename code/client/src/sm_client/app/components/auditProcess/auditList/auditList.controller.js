'use strict';
import $log from 'hlog';
import AuditProcessController from '../auditProcess.controller';

class AuditListController extends AuditProcessController {
    constructor(auditListService, dataService, $state, $stateParams, $q, $scope) {
        super('auditList', dataService, $state, $stateParams, $q, $scope);
        
        $("#auditIdentification").removeClass("active");
        $("#auditList").addClass("active");
        $("#auditResults").removeClass("active");

       
        this.activate();
    }

    activate() {
        super.activate();
       
    }

}

export default AuditListController;
