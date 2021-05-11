// LINT_TAG 174E41D72BD5D180A1FF9BE5DFE22113AB472E10EFE06B4AB99917E07EE928E2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import validationComponent from './validation.component';
import validationService from './validation.svc';

let validation = angular.module('validation', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.validation', {
                url: '/validation',
                template: '<validation></validation>'
            });
    })
    .directive('validation', validationComponent)
    .factory('validationService', validationService.factory);

export default validation;
