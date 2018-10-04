// LINT_TAG 8EEB3887EEEC8552A27A29A47AE91461B8ECC3D1243BF4880498AF7CE6E52A4A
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