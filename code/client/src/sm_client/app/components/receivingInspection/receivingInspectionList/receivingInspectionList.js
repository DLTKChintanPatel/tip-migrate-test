// LINT_TAG CDB3B36A0B8075A6A505E9956042731E3CD8D94510C1D8E5F250A24FA7BE36E5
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