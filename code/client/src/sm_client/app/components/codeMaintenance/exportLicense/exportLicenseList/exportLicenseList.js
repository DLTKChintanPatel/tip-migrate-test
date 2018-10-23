// LINT_TAG 6A2E4D60B8866EA038E478BC5F342E2710164F091946A1DAA0E93A93E86F4E74
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import exportLicenseListComponent from './exportLicenseList.component';
import exportLicenseListService from './exportLicenseList.svc';

let exportLicenseList = angular.module('exportLicenseList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.exportlicense.exportlicenselist', {
                url: '/exportlicenselist',
                params: {
                    redirectToState: null
                },
                template: '<exportlicenselist></exportlicenselist>'
            });
    })
.directive('exportlicenselist', exportLicenseListComponent)
.factory('exportLicenseListService', exportLicenseListService.factory);

export default exportLicenseList;