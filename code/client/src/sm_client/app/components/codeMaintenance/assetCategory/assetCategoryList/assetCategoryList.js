// LINT_TAG DFD3E82A0601C2A19BA76E16C4224101BBE362D11EDA2B5376FD1E99A1361D7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetCategoryListComponent from './assetCategoryList.component';
import assetCategoryListService from './assetCategoryList.svc';

let assetCategoryList = angular.module('assetCategoryList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetcategory.assetcategorylist', {
                url: '/assetcategorylist',
                template: '<assetcategorylist></assetcategorylist>'
            });
    })
.directive('assetcategorylist', assetCategoryListComponent)
.factory('assetCategoryListService', assetCategoryListService.factory);

export default assetCategoryList;
