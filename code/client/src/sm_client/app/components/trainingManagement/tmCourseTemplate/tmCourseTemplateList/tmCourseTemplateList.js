// LINT_TAG C8A03D5A7EF4C6096D9502E0B14BD4A34DE02DCFD9BCFBF8EDE983CF68AF6823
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
