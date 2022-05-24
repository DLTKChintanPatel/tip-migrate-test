// LINT_TAG C9E8622697330273135C79DADA3CF2B7A405ED5E2BB55E0718AC9D6328EA613A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chGeneralCodeUsageComponent from './chGeneralCodeUsage.component';
import chGeneralCodeUsageService from './chGeneralCodeUsage.svc';

let chGeneralCodeUsage = angular.module('chGeneralCodeUsage', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chcodeusage.chgeneralcodeusage', {
                url: '/chgeneralcodeusage',
                template: '<chgeneralcodeusage></chgeneralcodeusage>'
            });
    })
    .directive('chgeneralcodeusage', chGeneralCodeUsageComponent)
    .factory('chGeneralCodeUsageService', chGeneralCodeUsageService.factory);

export default chGeneralCodeUsage;