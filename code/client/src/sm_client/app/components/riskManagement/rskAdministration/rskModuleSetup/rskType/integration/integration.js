// LINT_TAG 87D6DF8FA8CA3AFD3E1047270454CFC5102D0CE133ACC0AF807F0EA6D2EC6CC4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import integrationComponent from './integration.component';
import integrationService from './integration.svc';

let integration = angular.module('integration', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.integration', {
                url: '/integration',
                template: '<integration></integration>'
            });
    })
    .directive('integration', integrationComponent)
    .factory('integrationService', integrationService.factory);

export default integration;