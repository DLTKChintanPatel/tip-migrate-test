// LINT_TAG F2D78EB32F9B2533288561D612CCC5610AF5E7D2F68B0BCFA16C98A793AF02FD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeActivationComponent from './amTypeActivation.component';
import amTypeActivationService from './amTypeActivation.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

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
