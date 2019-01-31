// LINT_TAG BDD322041413BD25CE4709CF84C5095718F0F394C9732140F20237D0CB8815F2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmCourseTemplateCourseComponent from './tmCourseTemplateCourse.component';
import tmCourseTemplateCourseService from './tmCourseTemplateCourse.svc';

import skillLevelFindForm from './../../../common/skillLevelFindForm/skillLevelFindForm';

let tmCourseTemplateCourse = angular.module('app.tmcoursetemplate.tmcoursetemplatecourse', [
	'ui.router','dx','ngSanitize','app.common', 'grid', skillLevelFindForm.name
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
