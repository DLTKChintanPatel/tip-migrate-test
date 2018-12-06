// LINT_TAG 474C341A5FB69F466E4FB82518F6F5996C28F580CBA8677579A05556729A80BB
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
import ipGlobalParamsValidation from './ipGlobalParamsValidation/ipGlobalParamsValidation';
import ipGlobalParamsCriteria from './ipGlobalParamsCriteria/ipGlobalParamsCriteria';
import ipGlobalParamsDefault from './ipGlobalParamsDefault/ipGlobalParamsDefault';
import ipGlobalParamsComments from './ipGlobalParamsComments/ipGlobalParamsComments';
import ipGlobalParamsDomain from './ipGlobalParams.domain';

import 'angular-ui-sortable';

let ipGlobalParams = angular.module('app.ipglobalparams', [
    'ui.router',
    'ui.bootstrap',
    // ipGlobalParamsQuery.name,
    ipGlobalParamsActivation.name,
    ipGlobalParamsHistory.name,
    ipGlobalParamsAutoSampling.name,
    ipGlobalParamsValidation.name,
    ipGlobalParamsCriteria.name,
    ipGlobalParamsDefault.name,
    ipGlobalParamsComments.name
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