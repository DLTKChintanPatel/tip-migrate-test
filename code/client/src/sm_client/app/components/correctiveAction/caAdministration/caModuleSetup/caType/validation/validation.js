// LINT_TAG A13D651514F7EE7D8640EF44822C08A8065BAA327C41A10F8DA857DDFACCD759
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import validationComponent from './validation.component';
import validationService from './validation.svc';

let validation = angular.module('validation', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.validation', {
                url: '/validation',
                template: '<validation></validation>'
            });
    })
    .directive('validation', validationComponent)
    .factory('validationService', validationService.factory);

export default validation;
