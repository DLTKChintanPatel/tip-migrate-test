// LINT_TAG 207FDD28137B42C29FBEFC1680A39F44A01EBF201DC4AEC960B9E03C8627D619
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
