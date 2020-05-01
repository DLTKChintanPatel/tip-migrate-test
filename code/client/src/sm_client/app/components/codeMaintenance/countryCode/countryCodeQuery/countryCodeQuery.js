// LINT_TAG D46B87E41EE9B3D8E8FDC16FEBD426BB48F8C6D9DAA9E9D37A9AC1F44CAB1A84
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from './../../../grid/grid';
import countryCodeQueryComponent from './countryCodeQuery.component';
import countryCodeQueryService from './countryCodeQuery.svc';

let countryCodeQuery = angular.module('countryCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.countrycode.countrycodequery', {
                url: '/countrycodequery',
                template: '<countrycodequery></countrycodequery>'
            });
    })
.directive('countrycodequery', countryCodeQueryComponent)
.factory('countryCodeQueryService', countryCodeQueryService.factory);

export default countryCodeQuery;