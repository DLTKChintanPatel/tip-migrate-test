// LINT_TAG 6135BC3C832E792637EDE32B27478BC96879944202FC530721152184B6913ABE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import exportLicensePartNumberRelComponent from './exportLicensePartNumberRel.component';
import exportLicensePartNumberRelService from './exportLicensePartNumberRel.svc';

let exportLicensePartNumberRel = angular.module('exportLicensePartNumberRel', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.exportlicense.exportlicensepartnumberrel', {
                url: '/exportlicensepartnumberrel',
                params: {
                    redirectToState: null
                },
                template: '<exportlicensepartnumberrel></exportlicensepartnumberrel>'
            });
    })
.directive('exportlicensepartnumberrel', exportLicensePartNumberRelComponent)
.factory('exportLicensePartNumberRelService', exportLicensePartNumberRelService.factory);

export default exportLicensePartNumberRel;