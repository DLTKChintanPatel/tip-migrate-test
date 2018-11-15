// LINT_TAG 4777E4B42E4C2F303409728938E5D0F441D1196459F059D6C7D6F989FEB12885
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