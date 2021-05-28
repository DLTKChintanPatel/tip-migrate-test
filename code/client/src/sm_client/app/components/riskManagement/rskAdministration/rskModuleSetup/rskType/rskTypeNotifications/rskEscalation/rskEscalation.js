// LINT_TAG A86155B8997F4A6976F439D2801C190A4803D5A801222C1E6AD0107969A8B49C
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
            .state('app.rsktype.rsktypenotifications.rskescalation', {
                url: '/rskescalation',
                template: '<rskescalation></rskescalation>'
            });
    })
    .directive('rskescalation', rskEscalationComponent)
    .factory('rskEscalationService', rskEscalationService.factory);

export default rskEscalation;