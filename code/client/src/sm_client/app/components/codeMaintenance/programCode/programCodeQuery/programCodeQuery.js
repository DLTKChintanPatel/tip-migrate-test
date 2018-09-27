// LINT_TAG C85AAB2B81723A0C83048A73C945868AE1D4A2231E5EC8A338D78EB1D15E66FD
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