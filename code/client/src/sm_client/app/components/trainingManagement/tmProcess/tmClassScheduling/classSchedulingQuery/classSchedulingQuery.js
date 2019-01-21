// LINT_TAG 73855354968B27AA62EB6FD27FF5380E77058848B93B0141C3B90F8EE9E949A3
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
