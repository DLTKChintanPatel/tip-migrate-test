// LINT_TAG CC58B64AD5378FCCF762C8EB5F3F9CA2A5585120D2847BA2E59E489932ABD16C
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskProcessingService from '../../../../../rskProcessing/rskProcessing.svc';
import template from '../../../../../rskProcessing/rskProcessing.html!text';
import controller from '../../../../../rskProcessing/rskProcessing.controller';

let rskTypeUiConfigRskProcessingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let rskTypeUiConfigRskProcessing = angular.module('rskTypeUiConfigRskProcessing', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktypeuiconfig.rskprocessing', {
                "url":      '/rskprocessing',
                "template": '<rskprocessing></rskprocessing>'
            });
    })
    .directive('rsktypeuiconfigrskprocessing', rskTypeUiConfigRskProcessingComponent)
    .factory('rskProcessingService', rskProcessingService.factory);

export default rskTypeUiConfigRskProcessing;