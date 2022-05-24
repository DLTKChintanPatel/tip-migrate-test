'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeValidationComponent from './amTypeValidation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

let amTypeValidationModule = angular.module('app.amtype.amtypevalidation', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amtype.amtypevalidation', {
                url: '/amtypevalidation',
                template: '<amtypevalidation></amtypevalidation>'
            });
    })
.directive('amtypevalidation', amTypeValidationComponent);

export default amTypeValidationModule;