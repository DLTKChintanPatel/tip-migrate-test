// LINT_TAG D3A72E8297FEE8064ECD97B868D00F3AFFBDF3F8A333C28F5B95D06F994CF7A4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import exportLicenseLoginIdRelComponent from './exportLicenseLoginIdRel.component';
import exportLicenseLoginIdRelService from './exportLicenseLoginIdRel.svc';

let exportLicenseLoginIdRel = angular.module('exportLicenseLoginIdRel', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.exportlicense.exportlicenseloginidrel', {
                url: '/exportlicenseloginidrel',
                params: {
                    redirectToState: null
                },
                template: '<exportlicenseloginidrel></exportlicenseloginidrel>'
            });
    })
.directive('exportlicenseloginidrel', exportLicenseLoginIdRelComponent)
.factory('exportLicenseLoginIdRelService', exportLicenseLoginIdRelService.factory);

export default exportLicenseLoginIdRel;