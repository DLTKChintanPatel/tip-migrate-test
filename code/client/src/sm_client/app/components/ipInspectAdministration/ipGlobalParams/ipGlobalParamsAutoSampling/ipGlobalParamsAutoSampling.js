// LINT_TAG CF72F29F2DC8040F3E797DB915940B1257641E8AA6EF93F028AF88E1BAFC6027
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import ipGlobalParamsAutoSamplingComponent from './ipGlobalParamsAutoSampling.component';
import ipGlobalParamsAutoSamplingService from './ipGlobalParamsAutoSampling.svc';

let ipGlobalParamsAutoSampling = angular.module('ipGlobalParamsAutoSampling', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipglobalparams.ipglobalparamsautosampling', {
                url: '/ipglobalparamsautosampling',
                template: '<ipglobalparamsautosampling></ipglobalparamsautosampling>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('ipglobalparamsautosampling', ipGlobalParamsAutoSamplingComponent)
.factory('ipGlobalParamsAutoSamplingService', ipGlobalParamsAutoSamplingService.factory);

export default ipGlobalParamsAutoSampling;