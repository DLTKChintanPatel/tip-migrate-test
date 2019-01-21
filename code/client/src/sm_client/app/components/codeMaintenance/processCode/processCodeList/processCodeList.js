// LINT_TAG 81F7BAC06025D7159626436F887ED3E866AE8BCB018FF45564E64319AC2A5857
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