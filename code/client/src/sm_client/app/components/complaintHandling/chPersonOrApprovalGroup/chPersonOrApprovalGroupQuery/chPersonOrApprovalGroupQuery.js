// LINT_TAG FF137161DD63B845C9B8A271C73076D8056E0DFDC46D61226544F67E890CE0BD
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
