// LINT_TAG 566B81CBA87E8E0FF76543B8131DDA8F69A4D2C15AC9E871E110728A007E4A9D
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