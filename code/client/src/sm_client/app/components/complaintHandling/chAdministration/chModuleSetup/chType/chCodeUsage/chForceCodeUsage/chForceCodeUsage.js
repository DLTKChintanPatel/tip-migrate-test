// LINT_TAG C99E1C76E91E5DFCAABDE8B178DE0C29D1000C19AA89994DAA775ED661F2815D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chForceCodeUsageComponent from './chForceCodeUsage.component';
import chForceCodeUsageService from './chForceCodeUsage.svc';

let chForceCodeUsage = angular.module('chForceCodeUsage', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chcodeusage.chforcecodeusage', {
                url: '/chforcecodeusage',
                template: '<chforcecodeusage></chforcecodeusage>'
            });
    })
    .directive('chforcecodeusage', chForceCodeUsageComponent)
    .factory('chForceCodeUsageService', chForceCodeUsageService.factory);

export default chForceCodeUsage;