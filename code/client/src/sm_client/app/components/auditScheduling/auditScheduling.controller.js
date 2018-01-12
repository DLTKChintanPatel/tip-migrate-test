'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class AuditSchedulingController extends ComponentController{
    constructor(name, dataService, auditschedulingdomain, $state, $stateParams, $q, $scope, $timeout){
        super(name, dataService, $state, $q, $scope);
        this.domain = auditschedulingdomain;        
        this.dataService = dataService;   
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }

    navigateToDetail(params) {
        this.$state.go('app.auditscheduling.auditschedulingdetail', params);
    }

}

export default AuditSchedulingController;

