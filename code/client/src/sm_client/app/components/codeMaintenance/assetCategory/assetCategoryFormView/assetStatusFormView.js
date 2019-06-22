// LINT_TAG 2E4ECC31FA1D9AEDD00055842A3553CD9239DBD78C7CBBF5C34B821B91271159
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import assetCategoryFormViewComponent from './assetCategoryFormView.component';
import assetCategoryFormViewService from './assetCategoryFormView.svc';

let assetCategoryFormView = angular.module('assetCategoryFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.assetcategory.assetcategoryformview', {
                url: '/assetcategoryformview',
                template: '<assetcategoryformview></assetcategoryformview>'
            });
    })
.directive('assetcategoryformview', assetCategoryFormViewComponent)
.factory('assetCategoryFormViewService', assetCategoryFormViewService.factory);

export default assetCategoryFormView;
