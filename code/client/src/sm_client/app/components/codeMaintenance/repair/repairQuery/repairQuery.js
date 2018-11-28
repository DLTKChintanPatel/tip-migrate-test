// LINT_TAG 3ED5DD4DC9561EA487B1FC455BA245F96A373CE0B553079F15E96103BEFABEE8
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
