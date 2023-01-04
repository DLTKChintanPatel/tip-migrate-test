// LINT_TAG F92C20F98CB3CBE84536911A26FC875CE3F978F49FD695D11FC040ADFF3B5E3C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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