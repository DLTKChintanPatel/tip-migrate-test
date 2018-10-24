// LINT_TAG 2BFA74D5EACC199831D463716765418B8072189F9C00D8F7AB950091DCEFA6EF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import exportLicenseGridViewComponent from './exportLicenseGridView.component';
import exportLicenseGridViewService from './exportLicenseGridView.svc';

let exportLicenseGridView = angular.module('exportLicenseGridView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.exportlicense.exportlicensegridview', {
                url: '/exportlicensegridview',
                params: {
                    redirectToState: null
                },
                template: '<exportlicensegridview></exportlicensegridview>'
            });
    })
.directive('exportlicensegridview', exportLicenseGridViewComponent)
.factory('exportLicenseGridViewService', exportLicenseGridViewService.factory);

export default exportLicenseGridView;