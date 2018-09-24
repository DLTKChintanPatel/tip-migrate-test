// LINT_TAG BBB59A14F70BEACB8B78BE6DED8699BAF3AE47DCBF24A0938CB5DC09AEE74E85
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
            .state('app.accesscontrol.loginid.exportLicenseList', {
                url: '/exportLicenseList',
                template: '<exportLicenseList></exportLicenseList>'
            });
    })
.directive('exportLicenseList', exportLicenseListComponent)
.factory('exportLicenseListService', exportLicenseListService.factory);

export default exportLicenseList;