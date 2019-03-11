// LINT_TAG D8CA117F0D56C22BA3861E0BE0E57769061DE5AF8197C8C60C51B0442189D379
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