// LINT_TAG 7774AD465A256EAA46AC500E69F0322A3AAB1B33AB7A03E37FC73E8A2E9258F8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import inspectionLevelListComponent from './inspectionLevelList.component';
import inspectionLevelListService from './inspectionLevelList.svc';

let inspectionLevelList = angular.module('inspectionLevelList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.inspectionlevel.inspectionlevellist', {
                url: '/inspectionlevellist',
                template: '<inspectionlevellist></inspectionlevellist>'
            });
    })
.directive('inspectionlevellist', inspectionLevelListComponent)
.factory('inspectionLevelListService', inspectionLevelListService.factory);

export default inspectionLevelList;