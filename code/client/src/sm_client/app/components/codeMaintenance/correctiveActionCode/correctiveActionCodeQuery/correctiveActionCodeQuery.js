// LINT_TAG 149905F2617507C0856318DCB51BE4D4B6F868E5A8A67B225608E423903206DF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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