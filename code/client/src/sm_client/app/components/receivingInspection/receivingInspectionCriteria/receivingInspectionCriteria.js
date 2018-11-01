// LINT_TAG CF8F0EDE03E67A4373DEDF42463A12211667633651220EF672CF4A125CB58DCF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import receivingInspectionCriteriaComponent from './receivingInspectionCriteria.component';
import receivingInspectionCriteriaService from './receivingInspectionCriteria.svc';

let receivingInspectionCriteria = angular.module('receivingInspectionCriteria', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.receivinginspection.receivinginspectioncriteria', {
                url: '/receivinginspectioncriteria',
                template: '<receivinginspectioncriteria></receivinginspectioncriteria>'
            });
    })
.directive('receivinginspectioncriteria', receivingInspectionCriteriaComponent)
.factory('receivingInspectionCriteriaService', receivingInspectionCriteriaService.factory);

export default receivingInspectionCriteria;