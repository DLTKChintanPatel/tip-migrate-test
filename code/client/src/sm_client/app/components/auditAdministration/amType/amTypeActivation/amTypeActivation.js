// LINT_TAG E71D43661E95DC02B0D589B2CEAE6899472C5D64CD22EAE86E440E35F4D38628
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeActivationComponent from './amTypeActivation.component';
import amTypeActivationService from './amTypeActivation.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let amTypeActivationModule = angular.module('app.amtype.amtypeactivation', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amtype.amtypeactivation', {
                url: '/amtypeactivation',
                template: '<amtypeactivation></amtypeactivation>'
            });
    })
    .directive('amtypeactivation', amTypeActivationComponent)
    .factory('amTypeActivationService', amTypeActivationService.factory);

export default amTypeActivationModule;
