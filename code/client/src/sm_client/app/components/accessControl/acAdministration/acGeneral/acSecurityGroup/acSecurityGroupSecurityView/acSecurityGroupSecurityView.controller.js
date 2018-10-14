// LINT_TAG 172A9D486C247203E30FA91D00B6E06FB8BDA4A339A955EF7ABB27431AAFFFE1
'use strict';
//import $log from 'hlog';
import acSecurityGroupController from '../acSecurityGroup.controller';

class acSecurityGroupSecurityViewController extends acSecurityGroupController {
    constructor(acSecurityGroupSecurityViewService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout) {
        super('acSecurityGroupSecurityView', dataService, acsecuritygroupdomain, acSecurityGroupSecurityViewService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = acsecuritygroupdomain;
        this.acSecurityGroupSecurityViewService = acSecurityGroupSecurityViewService;
        this.userData = this.dataService.getUser().getUserData();
    }
}

export default acSecurityGroupSecurityViewController;