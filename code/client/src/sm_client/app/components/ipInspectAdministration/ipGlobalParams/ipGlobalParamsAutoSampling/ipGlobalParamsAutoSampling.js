// LINT_TAG 9F8409581843170DECD1A42D9590173DA145BEB04056E1C87AA731F2D9957171
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipGlobalParamsAutoSamplingComponent from './ipGlobalParamsAutoSampling.component';
import ipGlobalParamsAutoSamplingService from './ipGlobalParamsAutoSampling.svc';

let ipGlobalParamsAutoSampling = angular.module('ipGlobalParamsAutoSampling', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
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