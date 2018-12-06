// LINT_TAG 9F8409581843170DECD1A42D9590173DA145BEB04056E1C87AA731F2D9957171
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import ipGlobalParamsDefaultComponent from './ipGlobalParamsDefault.component';
import ipGlobalParamsDefaultService from './ipGlobalParamsDefault.svc';

let ipGlobalParamsDefault = angular.module('ipGlobalParamsDefault', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipglobalparams.ipglobalparamsdefault', {
                url: '/ipglobalparamsdefault',
                template: '<ipglobalparamsdefault></ipglobalparamsdefault>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('ipglobalparamsdefault', ipGlobalParamsDefaultComponent)
.factory('ipGlobalParamsDefaultService', ipGlobalParamsDefaultService.factory);

export default ipGlobalParamsDefault;