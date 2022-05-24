// LINT_TAG 574C6E0B68798264EF40E59F0BFDF1CFFFE23171368C0EC71881545030990BDA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeEscalationComponent from './amTypeEscalation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';

let amTypeEscalationModule = angular.module('app.amtype.amtypeescalation', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.amtype.amtypeescalation', {
                url: '/amtypeescalation',
                template: '<amtypeescalation></amtypeescalation>'
            });
    })
.directive('amtypeescalation', amTypeEscalationComponent);

export default amTypeEscalationModule;
