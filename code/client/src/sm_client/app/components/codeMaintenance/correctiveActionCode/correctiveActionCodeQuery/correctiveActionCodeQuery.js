// LINT_TAG BD3B6580554D86ED6BBAD8B42E4D71ECA5C2DD1BBEDF57AD08AFD8A8EBF59222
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