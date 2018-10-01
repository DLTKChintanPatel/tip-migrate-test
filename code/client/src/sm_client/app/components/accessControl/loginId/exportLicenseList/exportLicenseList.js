// LINT_TAG BC5A5498238D8F2ED9E3E8E9A49E120FCD23A2AAD988CACDEE818F6F44135791
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import exportLicenseListComponent from './exportLicenseList.component';
import exportLicenseListService from './exportLicenseList.svc';

let exportLicenseList = angular.module('exportLicenseList', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.loginid.exportlicenselist', {
                url: '/exportlicenselist',
                template: '<exportlicenselist></exportlicenselist>'
            });
    })
.directive('exportlicenselist', exportLicenseListComponent)
.factory('exportLicenseListService', exportLicenseListService.factory);

export default exportLicenseList;