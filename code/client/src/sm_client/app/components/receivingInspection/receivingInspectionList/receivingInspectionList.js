// LINT_TAG 23853FA05C6637DF00F6CB35C40CDD683C303E4661AD21ABE329589A80E55636
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import receivingInspectionListComponent from './receivingInspectionList.component';
import receivingInspectionListService from './receivingInspectionList.svc';
import queryBuilder from "../../common/queryBuilder/queryBuilder";

let receivingInspectionList = angular.module('receivingInspectionList', [
	'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', queryBuilder.name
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