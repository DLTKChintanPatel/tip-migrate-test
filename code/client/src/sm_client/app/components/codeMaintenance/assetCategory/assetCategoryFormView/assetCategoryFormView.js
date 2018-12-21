// LINT_TAG 202ADC1354F69592A1B90EDD2D7BCE221299EB3FEDD8A94628AD90A2419491D1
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
