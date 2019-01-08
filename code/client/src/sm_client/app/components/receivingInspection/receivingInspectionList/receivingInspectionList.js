// LINT_TAG CDE9531E72E912C9401E70F16FF97B9437147C46DDC75F697A2DB16DE1432D90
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