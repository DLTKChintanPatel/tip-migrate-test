// LINT_TAG 5CE5A02498B005CAB20577F62F022FD6869362A67F8EA79C545D8A9FCCCFD75B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import exportLicenseComponent from './exportLicense.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import exportLicenseService from './exportLicense.svc';
import exportLicenseQuery from './exportLicenseQuery/exportLicenseQuery';
import exportLicenseGridView from './exportLicenseGridView/exportLicenseGridView';
import exportLicenseFormView from './exportLicenseFormView/exportLicenseFormView';
import exportLicensePartNumberRel from './exportLicensePartNumberRel/exportLicensePartNumberRel';
import exportLicenseLoginIdRel from './exportLicenseLoginIdRel/exportLicenseLoginIdRel';
import exportLicenseCountryCodeRel from './exportLicenseCountryCodeRel/exportLicenseCountryCodeRel';
import exportLicenseDomain from './exportLicense.domain';

import 'angular-ui-sortable';

let exportLicense = angular.module('app.exportlicense', [
    'ui.router',
    'ui.bootstrap',
    exportLicenseQuery.name,
    exportLicenseGridView.name,
    exportLicenseFormView.name,
    exportLicensePartNumberRel.name,
    exportLicenseLoginIdRel.name,
    exportLicenseCountryCodeRel.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.exportlicense', {
                abstract: true,
                url: '/exportlicense',
                template: '<exportlicense></exportlicense>'
            });
    })
.directive('exportlicense', exportLicenseComponent)
.factory('exportlicensedomain', exportLicenseDomain.factory)
.factory('exportlicenseservice', exportLicenseService.factory);
export default exportLicense;