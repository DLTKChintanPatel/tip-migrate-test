// LINT_TAG 2A43B54FA70530B1A97EF7CFEF59DD7A0FD2B22A96C1876929233BD5A0AB5F93
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import processCodeListComponent from './processCodeList.component';
import processCodeListService from './processCodeList.svc';

let processCodeList = angular.module('processCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.processcode.processcodelist', {
                url: '/processcodelist',
                template: '<processcodelist></processcodelist>'
            });
    })
.directive('processcodelist', processCodeListComponent)
.factory('processCodeListService', processCodeListService.factory);

export default processCodeList;