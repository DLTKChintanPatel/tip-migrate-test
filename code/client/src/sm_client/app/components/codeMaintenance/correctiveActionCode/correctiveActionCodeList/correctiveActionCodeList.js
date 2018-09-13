// LINT_TAG 3413045F58136B1C913188A4E2A5F316085D4F3513B2DEC9083C427D639FE1D5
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