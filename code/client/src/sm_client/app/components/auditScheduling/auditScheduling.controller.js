// LINT_TAG 7782DFB7CC3495BF7AFE683E68D1544F7539C8ABF5E2B9928CCD7245CB06F99F
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class AuditSchedulingController extends ComponentController {
    constructor(name, dataService, auditschedulingdomain, $state, $stateParams, $q, $scope, $timeout) {
        super(name, dataService, $state, $q, $scope);
        this.domain = auditschedulingdomain;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        super.activate();
    }

    navigateToDetail(params) {
        this.$state.go('app.auditscheduling.auditschedulingdetail', params);
    }
}

export default AuditSchedulingController;

