// LINT_TAG 6E608AE0246976E628EE60BF6DB502940C48133871E1D4445817AC3FC0AD852C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
