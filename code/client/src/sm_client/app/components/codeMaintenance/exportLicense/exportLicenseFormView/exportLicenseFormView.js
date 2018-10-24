// LINT_TAG BD0D83D56B7487B367652983E478F71DCDD0E5052DF989D0D94D6804D9A800E9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import exportLicenseFormViewComponent from './exportLicenseFormView.component';
import exportLicenseFormViewService from './exportLicenseFormView.svc';

let exportLicenseFormView = angular.module('exportLicenseFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.exportlicense.exportlicenseformview', {
                url: '/exportlicenseformview',
                params: {
                    redirectToState: null
                },
                template: '<exportlicenseformview></exportlicenseformview>'
            });
    })
.directive('exportlicenseformview', exportLicenseFormViewComponent)
.factory('exportLicenseFormViewService', exportLicenseFormViewService.factory);

export default exportLicenseFormView;