// LINT_TAG E6AE7E338E6974A6EF8B7C0DF47B9C4E649CBBEDBA5D9280D44E45CC735F449B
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