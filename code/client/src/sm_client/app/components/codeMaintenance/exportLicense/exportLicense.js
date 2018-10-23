// LINT_TAG 66AFF846891274B57A61A0841B488128D26FFE4DEB159741C8A94D290A02CEF4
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
import exportLicenseList from './exportLicenseList/exportLicenseList';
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
    exportLicenseList.name,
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