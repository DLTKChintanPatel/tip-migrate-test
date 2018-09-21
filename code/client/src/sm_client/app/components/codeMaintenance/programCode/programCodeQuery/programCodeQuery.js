// LINT_TAG 38CB126E2C44793201E13F017BB8F38B44AEDC0E9BEFA5515BADB03D7CDD0E47
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import programCodeQueryComponent from './programCodeQuery.component';
import programCodeQueryService from './programCodeQuery.svc';

let programCodeQuery = angular.module('programCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.programcode.programcodequery', {
                url: '/programcodequery',
                template: '<programcodequery></programcodequery>'
            });
    })
.directive('programcodequery', programCodeQueryComponent)
.factory('programCodeQueryService', programCodeQueryService.factory);

export default programCodeQuery;