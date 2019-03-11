// LINT_TAG C64BDD3C6591D670DF7241B70E60333CF08BFF98D1EC6E645FC5D26D3C90C354
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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