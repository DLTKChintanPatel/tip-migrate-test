// LINT_TAG 74185FB965E8654AE522D19FAA70DD1F8510EA76AD8F3B0F122E2C6575CF02F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chEscalationComponent from './chEscalation.component';
import chEscalationService from './chEscalation.svc';

let chTypeEscalation = angular.module('chTypeEscalation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chtype.chescalation', {
                "url":      '/chescalation',
                "template": '<chtypeescalation></chtypeescalation>'
            });
    })
    .directive('chtypeescalation', chEscalationComponent)
    .factory('chTypeEscalationService', chEscalationService.factory);

export default chTypeEscalation;
