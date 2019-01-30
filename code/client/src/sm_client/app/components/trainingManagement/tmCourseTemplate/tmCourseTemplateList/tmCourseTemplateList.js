// LINT_TAG 1710EBE8176E509199083D9E255C45E907D1FD241CF43E884940C936F78CC64D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import tmCourseTemplateListComponent from './tmCourseTemplateList.component';
import tmCourseTemplateListService from './tmCourseTemplateList.svc';

let tmCourseTemplateList = angular.module('app.tmcoursetemplate.tmcoursetemplatelist', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.tmcoursetemplate.tmcoursetemplatelist', {
                url: '/tmcoursetemplatelist',
                template: '<tmcoursetemplatelist></tmcoursetemplatelist>'
            });
    })
.directive('tmcoursetemplatelist', tmCourseTemplateListComponent)
.factory('tmCourseTemplateListService', tmCourseTemplateListService.factory);

export default tmCourseTemplateList;
