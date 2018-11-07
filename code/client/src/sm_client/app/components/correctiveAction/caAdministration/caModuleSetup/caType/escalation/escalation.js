// LINT_TAG 54D39B444889DB88D2C58CB6F1A84D5920464A28A7A5D1F4C975B19B780AC740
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