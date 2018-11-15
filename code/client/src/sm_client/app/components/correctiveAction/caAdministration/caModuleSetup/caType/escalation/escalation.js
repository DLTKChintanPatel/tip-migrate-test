// LINT_TAG 82A0BEDBEDF621512D25C0FBA63CABC30D4819C8E2C42A95ECA2975A9BC84784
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