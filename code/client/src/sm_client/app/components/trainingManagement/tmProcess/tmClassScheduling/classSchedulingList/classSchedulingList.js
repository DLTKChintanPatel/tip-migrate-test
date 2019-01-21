// LINT_TAG 6CCB6B46AF40E4350BDA5E0E1F8657AE02D12F86CDD74161F7422C6F5A44743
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
