// LINT_TAG 15C925BC7C03D453D8E3E46CD5D63A88D69159D4CE2E7D65CACB9E5A1D4D1459
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import dmCategoryFormViewComponent from './dmCategoryFormView.component';
import dmCategoryFormViewService from './dmCategoryFormView.svc';

let dmCategoryFormView = angular.module('dmCategoryFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmcategory.dmcategoryformview', {
                url: '/dmcategoryformview',
                params: {
                    redirectToState: null
                },
                template: '<dmcategoryformview></dmcategoryformview>'
            });
    })
.directive('dmcategoryformview', dmCategoryFormViewComponent)
.factory('dmCategoryFormViewService', dmCategoryFormViewService.factory);

export default dmCategoryFormView;