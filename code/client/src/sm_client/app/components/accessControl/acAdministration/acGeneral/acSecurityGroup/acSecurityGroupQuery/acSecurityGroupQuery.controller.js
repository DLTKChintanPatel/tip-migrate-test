// LINT_TAG EBBBC433F9CEF3F2FFDA7DB9FB06F0D9BFF671F9325621A8C80228AA2D3DC7A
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