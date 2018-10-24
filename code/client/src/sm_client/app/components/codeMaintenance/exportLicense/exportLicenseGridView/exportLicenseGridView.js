// LINT_TAG 99116328CB0E4FECABB181F22DB0BBAFF7F4D5973987E2E1F9B3BD814074ADA2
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