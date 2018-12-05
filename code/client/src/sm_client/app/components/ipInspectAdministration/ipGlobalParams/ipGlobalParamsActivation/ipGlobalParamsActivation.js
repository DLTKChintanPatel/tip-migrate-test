// LINT_TAG 9F8409581843170DECD1A42D9590173DA145BEB04056E1C87AA731F2D9957171
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipGlobalParamsActivationComponent from './ipGlobalParamsActivation.component';
import ipGlobalParamsActivationService from './ipGlobalParamsActivation.svc';

let ipGlobalParamsActivation = angular.module('ipGlobalParamsActivation', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipglobalparams.ipglobalparamsactivation', {
                url: '/ipglobalparamsactivation',
                template: '<ipglobalparamsactivation></ipglobalparamsactivation>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('ipglobalparamsactivation', ipGlobalParamsActivationComponent)
.factory('ipGlobalParamsActivationService', ipGlobalParamsActivationService.factory);

export default ipGlobalParamsActivation;