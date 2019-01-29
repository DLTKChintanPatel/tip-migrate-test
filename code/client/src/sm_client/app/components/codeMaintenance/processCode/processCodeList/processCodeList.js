// LINT_TAG D5A8D116EA0E9A09D2E42F278645977B027707CB5A552B058759A0F133028D2E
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