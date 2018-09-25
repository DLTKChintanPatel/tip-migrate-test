// LINT_TAG 9910875F769C47D7652AB95715ABE58296A6C57488FA2B6862995E12EF2FF33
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
.directive('exportLicenseList', exportLicenseListComponent)
.factory('exportLicenseListService', exportLicenseListService.factory);

export default exportLicenseList;