// LINT_TAG D678B091C6FA598C16D0F53A4F1177BF684FDF9DB735E07FD734D86909850B42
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
