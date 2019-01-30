// LINT_TAG 526D717AB0CD7DAECDCA97E6D5DAE11BE531A414371CB02A16DBB50EAEA639C6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

import tmCourseTemplateList from './tmCourseTemplateList/tmCourseTemplateList';
import tmCourseTemplateCourse from './tmCourseTemplateCourse/tmCourseTemplateCourse';

import tmCourseTemplateComponent from './tmCourseTemplate.component';
import tmCourseTemplateService from './tmCourseTemplate.svc';
import tmCourseTemplateDomain from './tmCourseTemplate.domain';

let tmCourseTemplate = angular.module('app.tmcoursetemplate', [
    'ui.router','dx','ngSanitize','app.common', 'grid', messageDialogBox.name,
    tmCourseTemplateList.name,
    tmCourseTemplateCourse.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tmcoursetemplate', {
                url: '/tmcoursetemplate',
                template: '<tmcoursetemplate></tmcoursetemplate>'
            });
    })
.directive('tmcoursetemplate', tmCourseTemplateComponent)
.factory('tmCourseTemplateService', tmCourseTemplateService.factory)
.factory('tmCourseTemplateDomain', tmCourseTemplateDomain.factory);

export default tmCourseTemplate;
