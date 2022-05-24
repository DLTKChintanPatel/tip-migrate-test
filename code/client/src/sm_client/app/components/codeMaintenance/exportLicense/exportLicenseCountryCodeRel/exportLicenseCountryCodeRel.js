// LINT_TAG 923ACF5A27A63B2DE2D762544F88BB34662B3E19F8EA9D0EF3D453E8B79D64BB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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