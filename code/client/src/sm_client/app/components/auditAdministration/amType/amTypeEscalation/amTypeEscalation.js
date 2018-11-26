// LINT_TAG C05D75CE672884BCE5EEB2E4EBBF4300F73E182806FA001FE87596C40E2ED6C1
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
