// LINT_TAG 1282905135D8869CEFD5606190C6990F629B9170C3F5AB2E7F42C946E57B4D69
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import taskCodeListComponent from './taskCodeList.component';
import taskCodeListService from './taskCodeList.svc';

let taskCodeList = angular.module('taskCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.taskcode.taskcodelist', {
                url: '/taskcodelist',
                template: '<taskcodelist></taskcodelist>'
            });
    })
.directive('taskcodelist', taskCodeListComponent)
.factory('taskCodeListService', taskCodeListService.factory);

export default taskCodeList;