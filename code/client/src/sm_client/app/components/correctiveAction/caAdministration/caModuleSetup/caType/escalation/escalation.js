// LINT_TAG 69188269A967AB1D3BBA77E71665598D0C560A618D99D6D95270684D20DE31E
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