// LINT_TAG 818D888108AAD74B26505A86D293B296EE01E1F07A52B81D0409BCF952D64C5D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import correctiveActionCodeQueryComponent from './correctiveActionCodeQuery.component';
import correctiveActionCodeQueryService from './correctiveActionCodeQuery.svc';

let correctiveActionCodeQuery = angular.module('correctiveActionCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.correctiveactioncode.correctiveactioncodequery', {
                url: '/correctiveactioncodequery',
                template: '<correctiveactioncodequery></correctiveactioncodequery>'
            });
    })
.directive('correctiveactioncodequery', correctiveActionCodeQueryComponent)
.factory('correctiveActionCodeQueryService', correctiveActionCodeQueryService.factory);

export default correctiveActionCodeQuery;