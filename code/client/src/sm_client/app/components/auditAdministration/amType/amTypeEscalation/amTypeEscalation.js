// LINT_TAG D7A1197986B02E4CDC69244C0E1D8455110FA0BB1864887EC8A6D144A56FC27E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import amTypeEscalationComponent from './amTypeEscalation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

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
