// LINT_TAG A5E4CA8C2A1AD82647883DCF2C41AD507B4B2D5B604B378C6A7887885923A69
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