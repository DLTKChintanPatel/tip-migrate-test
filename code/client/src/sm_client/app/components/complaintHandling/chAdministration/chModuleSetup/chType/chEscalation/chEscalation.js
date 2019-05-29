// LINT_TAG E269B8BA30AEE0370364F0D6435326A615BAE5145B7E092D2F4C81A3C3BC8362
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