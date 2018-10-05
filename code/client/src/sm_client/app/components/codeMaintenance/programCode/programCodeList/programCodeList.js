// LINT_TAG 4BA02308C01CD97B2FDB950FA8D9DB35B0072A099E7B47D30FAB982EE8D3E48B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import programCodeListComponent from './programCodeList.component';
import programCodeListService from './programCodeList.svc';

let programCodeList = angular.module('programCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.programcode.programcodelist', {
                url: '/programcodelist',
                template: '<programcodelist></programcodelist>'
            });
    })
.directive('programcodelist', programCodeListComponent)
.factory('programCodeListService', programCodeListService.factory);

export default programCodeList;