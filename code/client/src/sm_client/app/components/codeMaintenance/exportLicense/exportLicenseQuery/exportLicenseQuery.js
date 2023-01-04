// LINT_TAG B7CDCFD833974B9365BA9ECA6E551FA9C54F6ECB9F351C21ADF517003FC57158
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
                template: '<exportlicensequery></exportlicensequery>',
                params: {
                    accessType: null
                },
            });
    })
.directive('exportlicensequery', exportLicenseQueryComponent)
.factory('exportLicenseQueryService', exportLicenseQueryService.factory);

export default exportLicenseQuery;