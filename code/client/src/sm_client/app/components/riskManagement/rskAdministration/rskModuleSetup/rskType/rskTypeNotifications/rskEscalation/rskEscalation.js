// LINT_TAG 93B311F9C1CE5647AEF619D02A8BF1DE108EF23363D65558C53CCE463AA30D8A
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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