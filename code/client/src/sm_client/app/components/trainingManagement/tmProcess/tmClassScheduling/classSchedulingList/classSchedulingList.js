// LINT_TAG 99FE43C9A9656115AB541C28DC4B7B685E4F11DF86E84479D3372C54FC769BA2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import classSchedulingListComponent from './classSchedulingList.component';
import classSchedulingListService from './classSchedulingList.svc';

let classSchedulingList = angular.module('classSchedulingList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmclassscheduling.classschedulinglist', {
                url: '/classschedulinglist',
                template: '<classschedulinglist></classschedulinglist>'
            });
    })
.directive('classschedulinglist', classSchedulingListComponent)
.factory('classSchedulingListService', classSchedulingListService.factory);

export default classSchedulingList;
