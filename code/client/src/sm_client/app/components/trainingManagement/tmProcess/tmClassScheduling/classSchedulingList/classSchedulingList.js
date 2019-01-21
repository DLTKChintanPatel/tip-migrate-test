// LINT_TAG BCBD8469627FED1643881F45D6A922ADCC74389CA46A68640ADBAC5914B3E93E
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
