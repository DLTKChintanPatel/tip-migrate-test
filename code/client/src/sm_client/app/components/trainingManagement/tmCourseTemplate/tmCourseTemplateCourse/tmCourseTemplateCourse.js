// LINT_TAG EEC7B5F7C07C399361EE29D1A85E1EEE89E0C0B62E2960F9A84BEC13CE53FB23
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmCourseTemplateCourseComponent from './tmCourseTemplateCourse.component';
import tmCourseTemplateCourseService from './tmCourseTemplateCourse.svc';

let tmCourseTemplateCourse = angular.module('app.tmcoursetemplate.tmcoursetemplatecourse', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tmcoursetemplate.tmcoursetemplatecourse', {
                url: '/tmcoursetemplatecourse',
                template: '<tmcoursetemplatecourse></tmcoursetemplatecourse>'
            });
    })
.directive('tmcoursetemplatecourse', tmCourseTemplateCourseComponent)
.factory('tmCourseTemplateCourseService', tmCourseTemplateCourseService.factory);

export default tmCourseTemplateCourse;
