// LINT_TAG DE4B41F9843C66DFD5981DC4A4ACEFE729F9AA3B427A4B85ABCA449C828F3C2B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import dispositionCodeQueryComponent from './dispositionCodeQuery.component';
import dispositionCodeQueryService from './dispositionCodeQuery.svc';

let dispositionCodeQuery = angular.module('dispositionCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.dispositioncode.dispositioncodequery', {
                url: '/dispositioncodequery',
                template: '<dispositioncodequery></dispositioncodequery>'
            });
    })
.directive('dispositioncodequery', dispositionCodeQueryComponent)
.factory('dispositionCodeQueryService', dispositionCodeQueryService.factory);

export default dispositionCodeQuery;