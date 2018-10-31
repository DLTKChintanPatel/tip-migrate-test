// LINT_TAG CA7B66C7E69C2B2E9CC4029129F172BA0336ADA42B069280B2EB67B450FEFE8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import receivingInspectionListComponent from './receivingInspectionList.component';
import receivingInspectionListService from './receivingInspectionList.svc';

let receivingInspectionList = angular.module('receivingInspectionList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.receivinginspection.receivinginspectionlist', {
                url: '/receivinginspectionlist',
                template: '<receivinginspectionlist></receivinginspectionlist>'
            });
    })
.directive('receivinginspectionlist', receivingInspectionListComponent)
.factory('receivingInspectionListService', receivingInspectionListService.factory);

export default receivingInspectionList;