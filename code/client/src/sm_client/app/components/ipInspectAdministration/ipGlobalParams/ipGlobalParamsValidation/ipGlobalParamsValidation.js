// LINT_TAG 36DCCC60140A7D6EFC544276DB6241C2174F417D22700DDDC29D92DDE4F99745
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import ipGlobalParamsValidationComponent from './ipGlobalParamsValidation.component';
import ipGlobalParamsValidationService from './ipGlobalParamsValidation.svc';

let ipGlobalParamsValidation = angular.module('ipGlobalParamsValidation', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipglobalparams.ipglobalparamsvalidation', {
                url: '/ipglobalparamsvalidation',
                template: '<ipglobalparamsvalidation></ipglobalparamsvalidation>',
                params: {
                    accessType : null, 
                },
            });
    })
.directive('ipglobalparamsvalidation', ipGlobalParamsValidationComponent)
.factory('ipGlobalParamsValidationService', ipGlobalParamsValidationService.factory);

export default ipGlobalParamsValidation;