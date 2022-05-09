// LINT_TAG B69B0341B1744537D144F751483FAE39909D1D60C86219EB644CB28F34FABA13
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import rskEscalationComponent from './rskEscalation.component';
import rskEscalationService from './rskEscalation.svc';

let rskEscalation = angular.module('rskEscalation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.rsktype.rsktypenotifications.rsktypeescalation', {
                "url":      '/rsktypeescalation',
                "template": '<rsktypeescalation></rsktypeescalation>'
            });
    })
    .directive('rsktypeescalation', rskEscalationComponent)
    .factory('rskEscalationService', rskEscalationService.factory);

export default rskEscalation;