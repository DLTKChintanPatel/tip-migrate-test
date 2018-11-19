// LINT_TAG FFAEE288F312FB962878A80FB9DACB9983184168ECC1AA1B11245431119E05F9
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeIntegrationComponent from './amTypeIntegration.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let amTypeIntegrationModule = angular.module('app.amtype.amtypeintegration', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amtype.amtypeintegration', {
                url: '/amtypeintegration',
                template: '<amtypeintegration></amtypeintegration>'
            });
    })
.directive('amtypeintegration', amTypeIntegrationComponent);

export default amTypeIntegrationModule;
