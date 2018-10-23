// LINT_TAG 5E24BDB0A6B96AE64C2187D97557D42273715F5192E8341A35CFD7D1415DA6C8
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