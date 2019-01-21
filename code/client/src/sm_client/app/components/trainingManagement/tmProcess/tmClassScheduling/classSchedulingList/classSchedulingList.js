// LINT_TAG A58DE9AA970EF9AF323580CDAC2ED70F8F6248E8082FB2AB22F1A554F69CDE4B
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
