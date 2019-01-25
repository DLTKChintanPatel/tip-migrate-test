// LINT_TAG 40C18DE5CD4DF55ED1DD5E775EA847595973852B06C42574FE504DB94E70A992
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
