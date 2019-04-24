// LINT_TAG F0F30F364C84A60D44AD701E8F944F1B6A03AAB5301EE45B29732DE2E858119C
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
                template: '<tmcoursetemplatelist></tmcoursetemplatelist>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('tmcoursetemplatelist', tmCourseTemplateListComponent)
.factory('tmCourseTemplateListService', tmCourseTemplateListService.factory);

export default tmCourseTemplateList;
