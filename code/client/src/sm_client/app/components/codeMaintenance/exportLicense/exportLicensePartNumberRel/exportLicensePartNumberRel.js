// LINT_TAG 10FE173D491DD04B664CCDDD71373E7012AFD6FD8631958576C9BE5654351389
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