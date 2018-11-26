// LINT_TAG 773AA2C4EDD213E68A0DD2DE5B075E0E8F0CCF3D608C63BD5690BFA7D06D9557
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import repairQueryComponent from './repairQuery.component';
import repairQueryService from './repairQuery.svc';

let repairQuery = angular.module('repairQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.repair.repairquery', {
                url: '/repairquery',
                template: '<repairquery></repairquery>'
            });
    })
.directive('repairquery', repairQueryComponent)
.factory('repairqueryService', repairQueryService.factory);

export default repairQuery;
