// LINT_TAG C88C528A281DB48B6A72B46D98F225BC7C0AE8E906946AD58898E1FA54F8CA96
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