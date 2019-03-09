// LINT_TAG CB64F9CCA519D158B8E334B508B253418784802C465511D31DEBAC230C6C86DB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';;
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