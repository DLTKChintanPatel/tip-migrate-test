// LINT_TAG 47C61176D398C5D59611CD7DF95468E039C557967D4D01F24663DAB7A68342DB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import ipGlobalParamsValidationComponent from './ipGlobalParamsValidation.component';
import ipGlobalParamsValidationService from './ipGlobalParamsValidation.svc';

let ipGlobalParamsValidation = angular.module('ipGlobalParamsValidation', [
	'ui.router','ngSanitize','app.common'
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