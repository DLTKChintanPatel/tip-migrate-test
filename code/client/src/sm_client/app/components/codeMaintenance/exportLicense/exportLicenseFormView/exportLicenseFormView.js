// LINT_TAG 61795C5CDD3602F0ADD907DB2322C5176433AA15BFE84E6E32B535E5E0A52E26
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
import infoDrilldownForm from '../../../common/infoDrilldownForm/infoDrilldownForm'

let exportLicenseFormView = angular.module('exportLicenseFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid','infodrilldownform'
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