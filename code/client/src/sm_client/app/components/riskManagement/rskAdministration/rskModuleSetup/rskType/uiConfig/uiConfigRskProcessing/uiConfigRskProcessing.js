// LINT_TAG 70BE29A938BF25B039F5A23E293165490EC26EE5BB750253EEF1DC97BA4D3868
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import rskProcessingService from '../../../../../rskProcessing/rskProcessing.svc';
import template from '../../../../../rskProcessing/rskProcessing.html-modified.js';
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