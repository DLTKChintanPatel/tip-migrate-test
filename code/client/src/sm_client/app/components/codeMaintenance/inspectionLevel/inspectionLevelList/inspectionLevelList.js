// LINT_TAG 6D43F7C8471B91561A8FF4A40EBC878CCD46B3C8ABF8994E1023A6588644F07C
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