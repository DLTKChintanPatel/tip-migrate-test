// LINT_TAG 8A3CA6DB97966ED42022541FBA47FEE710AD1536E8C29183C51706544DB97A1A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import classSchedulingQueryComponent from './classSchedulingQuery.component';
import classSchedulingQueryService from './classSchedulingQuery.svc';
// import loginIdFindForm from '../../../../common/loginIdFindForm/loginIdFindForm';

let classSchedulingQuery = angular.module('classSchedulingQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid',
    // loginIdFindForm.name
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
