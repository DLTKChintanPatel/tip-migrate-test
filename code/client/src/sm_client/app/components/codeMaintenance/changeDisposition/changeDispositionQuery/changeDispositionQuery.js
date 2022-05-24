// LINT_TAG D2048B4C8A06A6902BBDC9E1BBEBD7974167870564571B5112DC890B26F66486
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import changeDispositionQueryComponent from './changeDispositionQuery.component';
import changeDispositionQueryService from './changeDispositionQuery.svc';

let changeDispositionQuery = angular.module('changeDispositionQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.changedisposition.changedispositionquery', {
                "url":      '/changedispositionquery',
                "template": '<changedispositionquery></changedispositionquery>'
            });
    })
    .directive('changedispositionquery', changeDispositionQueryComponent)
    .factory('changeDispositionQueryService', changeDispositionQueryService.factory);

export default changeDispositionQuery;