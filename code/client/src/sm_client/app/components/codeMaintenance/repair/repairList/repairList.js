// LINT_TAG 2D140A58EB3920D39F6C5ECC1CDE8BBFE5C6D48BE244243ADAEFF9ABD2DA7B23
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import repairListComponent from './repairList.component';
import repairListService from './repairList.svc';

let repairList = angular.module('repairList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.repair.repairlist', {
                url: '/repairlist',
                template: '<repairlist></repairlist>'
            });
    })
.directive('repairlist', repairListComponent)
.factory('repairListService', repairListService.factory);

export default repairList;
