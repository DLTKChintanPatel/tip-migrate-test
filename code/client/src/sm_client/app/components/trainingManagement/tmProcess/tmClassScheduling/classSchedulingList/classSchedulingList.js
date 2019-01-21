// LINT_TAG 8D26FB67265C1A6F5787D864E4A2E8E07E0B6CBEF2969057C1775266A817AB45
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
