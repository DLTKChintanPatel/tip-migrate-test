// LINT_TAG 1E5AE8B59614C6234CCD410A676F30A7EC85BC37B8CB46ADDAD4A0879BDC3D7B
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