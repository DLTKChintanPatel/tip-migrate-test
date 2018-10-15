// LINT_TAG 381109959A5CADF1D3BB6119A51C30AEEE6870802DE2B05AF19A73262901A22C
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