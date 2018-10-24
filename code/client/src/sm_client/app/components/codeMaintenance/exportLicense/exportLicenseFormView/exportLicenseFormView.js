// LINT_TAG CADA47F8331A77AF6CB1C1AA91552F5A02A5F7BCF04542DB0DD13CDDB60D16A5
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