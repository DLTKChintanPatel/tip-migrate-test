// LINT_TAG 516236FB746C5E8BD82CAFF651F46A1C5518ABE9A559609E7DCC14CB61C0279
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