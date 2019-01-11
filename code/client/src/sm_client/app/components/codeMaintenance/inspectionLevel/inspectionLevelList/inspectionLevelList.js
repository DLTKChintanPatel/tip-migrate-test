// LINT_TAG 45759D08C331963A0447E2D1CC1DFF544B842F7E764C3C391C4BB30F55045D41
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