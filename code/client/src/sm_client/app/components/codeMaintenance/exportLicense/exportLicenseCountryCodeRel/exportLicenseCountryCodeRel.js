// LINT_TAG 95889676B3C38784353C1A61843897865ABCD5436ABC3F9108DE80F24439D384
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