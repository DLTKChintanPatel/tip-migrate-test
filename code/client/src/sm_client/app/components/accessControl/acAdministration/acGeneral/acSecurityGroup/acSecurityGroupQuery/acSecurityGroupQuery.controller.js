// LINT_TAG 99715CF00086C4760287D418D6708A13616C136CC606ABB6143FBA24C11A322B
'use strict';
//import $log from 'hlog';
import acSecurityGroupController from '../acSecurityGroup.controller';

class acSecurityGroupQueryController extends acSecurityGroupController {
    constructor(acSecurityGroupQueryService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout) {
        super('acSecurityGroupQuery', dataService, acsecuritygroupdomain, acSecurityGroupQueryService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = acsecuritygroupdomain;
        this.acSecurityGroupQueryService = acSecurityGroupQueryService;
        this.userData = this.dataService.getUser().getUserData();
    }
}

export default acSecurityGroupQueryController;