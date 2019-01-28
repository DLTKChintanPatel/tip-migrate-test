// LINT_TAG 24495387F870C9016C4ADCA87488BF1DF9AEFF31C99ADBB09CED4DC7E99A21C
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
