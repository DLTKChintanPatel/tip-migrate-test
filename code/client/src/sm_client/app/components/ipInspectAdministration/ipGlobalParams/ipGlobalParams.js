// LINT_TAG F81EB885C7A49A0DD1C4383C5D9E560D14467356CA029119F83541BD816AC559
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