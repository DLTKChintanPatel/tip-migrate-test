// LINT_TAG 7A1BCEF98A63D54639B1A405B6CFF699CCF1338E33406B8742D5A66EC63CCD79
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
