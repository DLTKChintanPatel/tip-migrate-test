// LINT_TAG 1B400042BD6472FCCA15E94DB40934FAB9F29EFA3BC9963DA6179FEE2614A67B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import classSchedulingQueryComponent from './classSchedulingQuery.component';
import classSchedulingQueryService from './classSchedulingQuery.svc';
import skillLevelFindForm from '../../../../common/skillLevelFindForm/skillLevelFindForm';

let classSchedulingQuery = angular.module('classSchedulingQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid', skillLevelFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmclassscheduling.classschedulingquery', {
                url: '/classschedulingquery',
                template: '<classschedulingquery></classschedulingquery>'
            });
    })
.directive('classschedulingquery', classSchedulingQueryComponent)
.factory('classSchedulingQueryService', classSchedulingQueryService.factory);

export default classSchedulingQuery;
