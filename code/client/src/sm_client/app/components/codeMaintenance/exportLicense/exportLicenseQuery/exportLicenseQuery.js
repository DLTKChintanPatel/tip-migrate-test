// LINT_TAG 623518E4BFDDDE72142A3F87DD94B62A8990425FD600B6151A1329FC0CA53C7E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import exportLicenseQueryComponent from './exportLicenseQuery.component';
import exportLicenseQueryService from './exportLicenseQuery.svc';

let exportLicenseQuery = angular.module('exportLicenseQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.exportlicense.exportlicensequery', {
                url: '/exportlicensequery',
                template: '<exportlicensequery></exportlicensequery>'
            });
    })
.directive('exportlicensequery', exportLicenseQueryComponent)
.factory('exportLicenseQueryService', exportLicenseQueryService.factory);

export default exportLicenseQuery;