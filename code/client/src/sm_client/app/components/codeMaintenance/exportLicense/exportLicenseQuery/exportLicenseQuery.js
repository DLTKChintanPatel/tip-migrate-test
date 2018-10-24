// LINT_TAG 937358F2B5D7FC6357AF15C2F2EC9D0EB0BBF6B3E97B39BF8A0E5F3ACD9D7C7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import exportLicenseQueryComponent from './exportLicenseQuery.component';
import exportLicenseQueryService from './exportLicenseQuery.svc';

let exportLicenseQuery = angular.module('exportLicenseQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.exportlicense.exportlicensequery', {
                url: '/exportlicensequery',
                template: '<exportlicensequery></exportlicensequery>'
            });
    })
.directive('exportlicensequery', exportLicenseQueryComponent)
.factory('exportLicenseQueryService', exportLicenseQueryService.factory);

export default exportLicenseQuery;