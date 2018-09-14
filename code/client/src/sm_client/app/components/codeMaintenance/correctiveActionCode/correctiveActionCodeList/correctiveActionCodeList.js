// LINT_TAG 1D9DC4DF82835B352369843CD1254F513F8508ABFAE569F72BE529F186A4D69B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import correctiveActionCodeListComponent from './correctiveActionCodeList.component';
import correctiveActionCodeListService from './correctiveActionCodeList.svc';

let correctiveActionCodeList = angular.module('correctiveActionCodeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.correctiveactioncode.correctiveactioncodelist', {
                url: '/correctiveactioncodelist',
                template: '<correctiveactioncodelist></correctiveactioncodelist>'
            });
    })
.directive('correctiveactioncodelist', correctiveActionCodeListComponent)
.factory('correctiveActionCodeListService', correctiveActionCodeListService.factory);

export default correctiveActionCodeList;