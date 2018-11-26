// LINT_TAG 71D15F5F188FEEC7B463ACEDFA06FA20A8184A6271C13FE5AF781DB4846A2772
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTaskCodeListComponent from './dmTaskCodeList.component';
import dmTaskCodeListService from './dmTaskCodeList.svc';

let dmTaskCodeList = angular.module('dmTaskCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmtaskcode.dmtaskcodelist', {
                url: '/dmtaskcodelist',
                template: '<dmtaskcodelist></dmtaskcodelist>'
            });
    })
.directive('dmtaskcodelist', dmTaskCodeListComponent)
.factory('dmTaskCodeListService', dmTaskCodeListService.factory);

export default dmTaskCodeList;