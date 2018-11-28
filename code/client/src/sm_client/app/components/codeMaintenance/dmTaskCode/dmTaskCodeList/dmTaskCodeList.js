// LINT_TAG 5ECA2B74B9B56B614E726F5F525A7C1B100E7934EBC714B899AC7F0EEACBFDC7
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