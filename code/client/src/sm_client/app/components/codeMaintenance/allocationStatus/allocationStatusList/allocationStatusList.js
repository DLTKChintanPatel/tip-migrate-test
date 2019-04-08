// LINT_TAG DBDB584E88845849F608ADFA3D25A5EB65FB50CBFBFAC2671C83207B1B5455E2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import allocationStatusListComponent from './allocationStatusList.component';
import allocationStatusListService from './allocationStatusList.svc';

let allocationStatusList = angular.module('allocationStatusList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.allocationstatus.allocationstatuslist', {
                url: '/allocationstatuslist',
                template: '<allocationstatuslist></allocationstatuslist>'
            });
    })
.directive('allocationstatuslist', allocationStatusListComponent)
.factory('allocationStatusListService', allocationStatusListService.factory);

export default allocationStatusList;
