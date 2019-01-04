// LINT_TAG 12E89B73F11B86D8092A80C93BEC4A4A42C98F94E52B82DC2FAC8C838790B3C8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assetCategoryComponent from './assetCategory.component';
import 'angular-sanitize';
import assetCategoryService from './assetCategory.svc';
import assetCategoryQuery from './assetCategoryQuery/assetCategoryQuery';
import assetCategoryList from './assetCategoryList/assetCategoryList';
import assetCategoryFormView from './assetCategoryFormView/assetCategoryFormView';
import assetCategoryDomain from './assetCategory.domain';
import 'angular-ui-sortable';

let assetCategory = angular.module('assetcategory', [
    'ui.router',
    'ui.bootstrap',
    assetCategoryQuery.name,
    assetCategoryList.name,
    assetCategoryFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.codemaintenance.assetcategory', {
                abstract: false,
                url: '/assetcategory',
                params: {
                    accessType: null,
                },
                template: '<assetcategory></assetcategory>'
            });
    })
.directive('assetcategory', assetCategoryComponent)
.factory('assetcategorydomain', assetCategoryDomain.factory)
.factory('assetcategoryservice', assetCategoryService.factory);
export default assetCategory;