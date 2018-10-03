// LINT_TAG 99E3E5FD316B94EFBD336E8D87B993A23107ED18DD3F5E1706D518FCC735DED3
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