// LINT_TAG C9A66024BEE14E2EB34BAE488D94ADA0D75F60DA87EB354349C0B61963105910
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import chPersonOrApprovalGroupQueryComponent from './chPersonOrApprovalGroupQuery.component';
import chPersonOrApprovalGroupQueryService from './chPersonOrApprovalGroupQuery.svc';

let chPersonOrApprovalGroupQuery = angular.module('app.chpersonorapprovalgroup.chpersonorapprovalgroupquery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chpersonorapprovalgroup.chpersonorapprovalgroupquery', {
                url: '/chpersonorapprovalgroupquery',
                template: '<chpersonorapprovalgroupquery></chpersonorapprovalgroupquery>'
            });
    })
.directive('chpersonorapprovalgroupquery', chPersonOrApprovalGroupQueryComponent)
.factory('chPersonOrApprovalGroupQueryService', chPersonOrApprovalGroupQueryService.factory);

export default chPersonOrApprovalGroupQuery;
