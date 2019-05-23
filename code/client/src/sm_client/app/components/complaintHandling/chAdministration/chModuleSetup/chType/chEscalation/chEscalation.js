// LINT_TAG 4D1C43CA166CFF2B6309EC678D713588882927190FBD9DC87B376C06DEAF2549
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