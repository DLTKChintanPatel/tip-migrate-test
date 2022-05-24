// LINT_TAG 67D12281DB2BEF332D9EA13A74D8F3CF306DA03C4A2F9B8DD0CD4E31816EEE50
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ipGlobalParamsActivationComponent from './ipGlobalParamsActivation.component';
import ipGlobalParamsActivationService from './ipGlobalParamsActivation.svc';

let ipGlobalParamsActivation = angular.module('ipGlobalParamsActivation', [
	'ui.router','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ipglobalparams.ipglobalparamsactivation', {
                url: '/ipglobalparamsactivation',
                template: '<ipglobalparamsactivation></ipglobalparamsactivation>',
            });
    })
.directive('ipglobalparamsactivation', ipGlobalParamsActivationComponent)
.factory('ipGlobalParamsActivationService', ipGlobalParamsActivationService.factory);

export default ipGlobalParamsActivation;