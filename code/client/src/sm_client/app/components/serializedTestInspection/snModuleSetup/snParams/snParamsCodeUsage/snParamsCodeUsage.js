// LINT_TAG 267A19215AD4B1F0D61D1D9A21AAB5FE59CDBCF5B031537DA24C6B175B61DF4A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import snParamsCodeUsageComponent from './snParamsCodeUsage.component';
import snParamsCodeUsageService from './snParamsCodeUsage.svc';

let snParamsCodeUsage = angular.module('snParamsCodeUsage', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.snparams.snparamscodeusage', {
                url: '/snparamscodeusage',
                template: '<snparamscodeusage></snparamscodeusage>',
            });
    })
.directive('snparamscodeusage', snParamsCodeUsageComponent)
.factory('snParamsCodeUsageService', snParamsCodeUsageService.factory);

export default snParamsCodeUsage;