// LINT_TAG ADC97727A17CD290C396E9954A2221DF714596B69903ECD8948637DDCA694FF8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ipGlobalParamsComponent from './ipGlobalParams.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import ipGlobalParamsService from './ipGlobalParams.svc';
import ipGlobalParamsActivation from './ipGlobalParamsActivation/ipGlobalParamsActivation';
import ipGlobalParamsHistory from './ipGlobalParamsHistory/ipGlobalParamsHistory';
import ipGlobalParamsAutoSampling from './ipGlobalParamsAutoSampling/ipGlobalParamsAutoSampling';
// import ipGlobalParamsReview from './ipGlobalParamsReview/ipGlobalParamsReview';
import ipGlobalParamsDomain from './ipGlobalParams.domain';

import 'angular-ui-sortable';

let ipGlobalParams = angular.module('app.ipglobalparams', [
    'ui.router',
    'ui.bootstrap',
    // ipGlobalParamsQuery.name,
    ipGlobalParamsActivation.name,
    ipGlobalParamsHistory.name,
    ipGlobalParamsAutoSampling.name,
    // ipGlobalParamsUsage.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipglobalparams', {
                abstract: true,
                url: '/ipglobalparams',
                template: '<ipglobalparams></ipglobalparams>'
            });
    })
.directive('ipglobalparams', ipGlobalParamsComponent)
.factory('ipglobalparamsdomain', ipGlobalParamsDomain.factory)
.factory('ipglobalparamsservice', ipGlobalParamsService.factory);
export default ipGlobalParams;