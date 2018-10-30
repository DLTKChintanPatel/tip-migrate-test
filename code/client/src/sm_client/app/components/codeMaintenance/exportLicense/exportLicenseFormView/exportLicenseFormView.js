// LINT_TAG 6326215D58ECBE857D9D377EBF77BDAEF629F1A6B64385D2E6F814B3B1AF2106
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
                template: '<exportlicenseformview></exportlicenseformview>'
            });
    })
.directive('exportlicenseformview', exportLicenseFormViewComponent)
.factory('exportLicenseFormViewService', exportLicenseFormViewService.factory);

export default exportLicenseFormView;