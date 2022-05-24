// LINT_TAG C646B6025851F337F8B663EF2BA93B65E072EF36746C4BD7E7DCC9B3BEFE1873
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chCodeUsageComponent from './chCodeUsage.component';
import chCodeUsageService from './chCodeUsage.svc';

let chCodeUsage = angular.module('chCodeUsage', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chcodeusage', {
                url: '/chcodeusage',
                abstract: true,
                template: '<chcodeusage></chcodeusage>'
            });
    })
    .directive('chcodeusage', chCodeUsageComponent)
    .factory('chCodeUsageService', chCodeUsageService.factory);

export default chCodeUsage;