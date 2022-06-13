// LINT_TAG 6A6E55E2B8C3AF520D1CD4B698FB5FA3990E4BFFC1F5F86F263FDACE38E538CF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../../grid/grid';
import mdCategoryListComponent from './mdCategoryList.component';
import mdCategoryListService from './mdCategoryList.svc';

let mdCategoryList = angular.module('mdCategoryList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmjobtype.tmjobtypelist', {
                "url":      '/tmjobtypelist',
                "template": '<tmjobtypelist></tmjobtypelist>'
            });
    })
    .directive('tmjobtypelist', mdCategoryListComponent)
    .factory('mdCategoryListService', mdCategoryListService.factory);

export default mdCategoryList;