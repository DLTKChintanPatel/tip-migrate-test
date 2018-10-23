// LINT_TAG CF2B1350E65146B889D9F76C9F9EEB73AA91A3B576B2D0248B176ED803AA8932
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