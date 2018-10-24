// LINT_TAG 3AD29C24F2B90458160DB7737FEBBDEA713DDF116ECC70084A2C4498DB1C6755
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
import countryCodeFindForm from '../../../common/countryCodeFindForm/countryCodeFindForm';

let exportLicenseCountryCodeRel = angular.module('exportLicenseCountryCodeRel', [
	'ui.router','dx','ngSanitize','app.common', 'grid','countrycodefindform'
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