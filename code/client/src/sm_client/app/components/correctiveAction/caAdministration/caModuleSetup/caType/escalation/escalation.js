// LINT_TAG 5A64EF193D042EE9738CE3086EDAF56D7F1B959E7DF07F5D720C6883CFBAE5B5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import escalationComponent from './escalation.component';
import escalationService from './escalation.svc';

let escalation = angular.module('escalation', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.escalation', {
                url: '/escalation',
                template: '<escalation></escalation>'
            });
    })
    .directive('escalation', escalationComponent)
    .factory('escalationService', escalationService.factory);

export default escalation;