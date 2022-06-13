// LINT_TAG 1C44320F91AE57A4977BA6D4D6E13C17A58F1AD05AA1C646EA29040C62C98A5E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../../../grid/grid';
import mdCategoryQueryComponent from './mdCategoryQuery.component';
import mdCategoryQueryService from './mdCategoryQuery.svc';

let mdCategoryQuery = angular.module('mdCategoryQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmjobtype.tmjobtypequery', {
                "url":      '/tmjobtypequery',
                "template": '<tmjobtypequery></tmjobtypequery>'
            });
    })
    .directive('tmjobtypequery', mdCategoryQueryComponent)
    .factory('mdCategoryQueryService', mdCategoryQueryService.factory);

export default mdCategoryQuery;