// LINT_TAG 358BF08BC6079B8A5B1C713557B9F15B9AE0FEF901413CF46224EE60E9383082
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import receivingInspectionListComponent from './receivingInspectionList.component';
import receivingInspectionListService from './receivingInspectionList.svc';
// import queryBuilder from "../../common/queryBuilder/queryBuilder";

let receivingInspectionList = angular.module('receivingInspectionList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    // queryBuilder.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.receivinginspection.receivinginspectionlist', {
                "url":      '/receivinginspectionlist',
                "template": '<receivinginspectionlist></receivinginspectionlist>',
                "params":   { "data": null }
            });
    })
    .directive('receivinginspectionlist', receivingInspectionListComponent)
    .factory('receivingInspectionListService', receivingInspectionListService.factory);

export default receivingInspectionList;