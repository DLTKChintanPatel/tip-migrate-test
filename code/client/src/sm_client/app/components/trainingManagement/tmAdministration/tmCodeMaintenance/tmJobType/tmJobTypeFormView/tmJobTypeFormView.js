// LINT_TAG 4F263BE9E44EB85263CB5C79DEBB1960BFF9802A778746AABFE9C79439AC29A6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../../grid/grid';
import mdCategoryFormViewComponent from './mdCategoryFormView.component';
import mdCategoryFormViewService from './mdCategoryFormView.svc';

let mdCategoryFormView = angular.module('mdCategoryFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmjobtype.tmjobtypeformview', {
                "url":      '/tmjobtypeformview',
                "template": '<tmjobtypeformview></tmjobtypeformview>'
            });
    })
    .directive('tmjobtypeformview', mdCategoryFormViewComponent)
    .factory('mdCategoryFormViewService', mdCategoryFormViewService.factory);

export default mdCategoryFormView;