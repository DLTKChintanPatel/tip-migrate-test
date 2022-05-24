// LINT_TAG 745938309419FA73BC90E437A60CC8F403F68B0920762F63858D0A556F72AB80
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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