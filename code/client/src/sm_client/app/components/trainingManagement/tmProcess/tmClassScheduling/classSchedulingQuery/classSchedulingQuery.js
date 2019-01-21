// LINT_TAG 294045A23B113C22092CAECA6C97E8AB95C079863CA4EB4A04CE132254340899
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
