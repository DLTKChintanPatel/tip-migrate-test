// LINT_TAG D7C055108F2336746EF563AC3F2F75E7ED013C73E1AEA98F8CC884229D35E2A8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chEscalationComponent from './chEscalation.component';
import chEscalationService from './chEscalation.svc';

let chEscalation = angular.module('chEscalation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chescalation', {
                "url":      '/chescalation',
                "template": '<chescalation></chescalation>'
            });
    })
    .directive('chescalation', chEscalationComponent)
    .factory('chEscalationService', chEscalationService.factory);

export default chEscalation;