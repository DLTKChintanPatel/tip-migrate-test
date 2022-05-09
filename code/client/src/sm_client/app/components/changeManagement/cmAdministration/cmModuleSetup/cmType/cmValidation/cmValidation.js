// LINT_TAG 93F8DAC83CCED59CF6C7893D160042EFF0DF877D4CFD19AB49210FA0C5DB7E59
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import cmValidationComponent from './cmValidation.component';
import cmValidationService from './cmValidation.svc';

let cmValidation = angular.module('cmValidation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cmtype.cmvalidation', {
                "url":      '/cmvalidation',
                "template": '<cmvalidation></cmvalidation>'
            });
    })
    .directive('cmvalidation', cmValidationComponent)
    .factory('cmValidationService', cmValidationService.factory);

export default cmValidation;
