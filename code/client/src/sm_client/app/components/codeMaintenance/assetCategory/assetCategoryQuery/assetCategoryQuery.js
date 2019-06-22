// LINT_TAG 53698011A909DF8F4600A31D0B1AF95DAFD3306186F906B31DAF23A321F09100
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetCategoryQueryComponent from './assetCategoryQuery.component';
import assetCategoryQueryService from './assetCategoryQuery.svc';

let assetCategoryQuery = angular.module('assetCategoryQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetcategory.assetcategoryquery', {
                url: '/assetcategoryquery',
                template: '<assetcategoryquery></assetcategoryquery>'
            });
    })
.directive('assetcategoryquery', assetCategoryQueryComponent)
.factory('assetcategoryqueryService', assetCategoryQueryService.factory);

export default assetCategoryQuery;
