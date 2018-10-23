// LINT_TAG 556D3E0694FEE54E65E954FDCAF4CFC4EA96875FD30E5801F698C0E8FDB254A8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import exportLicenseCountryCodeRelComponent from './exportLicenseCountryCodeRel.component';
import exportLicenseCountryCodeRelService from './exportLicenseCountryCodeRel.svc';

let exportLicenseCountryCodeRel = angular.module('exportLicenseCountryCodeRel', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.exportlicense.exportlicensecountrycoderel', {
                url: '/exportlicensecountrycoderel',
                params: {
                    redirectToState: null
                },
                template: '<exportlicensecountrycoderel></exportlicensecountrycoderel>'
            });
    })
.directive('exportlicensecountrycoderel', exportLicenseCountryCodeRelComponent)
.factory('exportLicenseCountryCodeRelService', exportLicenseCountryCodeRelService.factory);

export default exportLicenseCountryCodeRel;