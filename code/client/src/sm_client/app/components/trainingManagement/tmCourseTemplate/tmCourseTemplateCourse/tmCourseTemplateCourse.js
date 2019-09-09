// LINT_TAG AF09F31D863B584F1F8940DEE59DD3A1EFCBAE504CEEE3D303FAF646D2CB48A9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmCourseTemplateCourseComponent from './tmCourseTemplateCourse.component';
import tmCourseTemplateCourseService from './tmCourseTemplateCourse.svc';

import skillLevelFindForm from './../../../common/skillLevelFindForm/skillLevelFindForm';
import personnelIdFindForm from './../../../common/personnelIdFindForm/personnelIdFindForm';

let tmCourseTemplateCourse = angular.module('app.tmcoursetemplate.tmcoursetemplatecourse', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', skillLevelFindForm.name, personnelIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tmcoursetemplate.tmcoursetemplatecourse', {
                "url":      '/tmcoursetemplatecourse',
                "template": '<tmcoursetemplatecourse></tmcoursetemplatecourse>'
            });
    })
    .directive('tmcoursetemplatecourse', tmCourseTemplateCourseComponent)
    .factory('tmCourseTemplateCourseService', tmCourseTemplateCourseService.factory);

export default tmCourseTemplateCourse;
