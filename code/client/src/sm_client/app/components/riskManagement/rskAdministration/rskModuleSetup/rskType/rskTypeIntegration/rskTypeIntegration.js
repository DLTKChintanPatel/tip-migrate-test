// LINT_TAG 87D6DF8FA8CA3AFD3E1047270454CFC5102D0CE133ACC0AF807F0EA6D2EC6CC4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import rskTypeIntegrationComponent from './rskTypeIntegration.component';
import rskTypeIntegrationService from './rskTypeIntegration.svc';

let rskTypeIntegration = angular.module('rskTypeIntegration', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktypeintegration', {
                url: '/rsktypeintegration',
                template: '<rsktypeintegration></rsktypeintegration>'
            });
    })
    .directive('rsktypeintegration', rskTypeIntegrationComponent)
    .factory('rskTypeIntegrationService', rskTypeIntegrationService.factory);

export default rskTypeIntegration;