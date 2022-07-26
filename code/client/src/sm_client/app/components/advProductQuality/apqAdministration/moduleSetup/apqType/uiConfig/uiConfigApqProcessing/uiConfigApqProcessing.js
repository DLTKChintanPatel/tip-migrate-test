// LINT_TAG 59BF8D32F895ED320078D1374D477661ADA8900A47E9A69A609C2AC6C35DE2C3
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
// import apqProcessingService from '../../../../../apqProcessing/apqProcessing.svc';
import template from '../../../../../apqProcessing/apqProcessing.html-modified.js';
import controller from '../../../../../apqProcessing/apqProcessing.controller';

let apqTypeUiConfigApqProcessingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let apqTypeUiConfigApqProcessing = angular.module('apqTypeUiConfigApqProcessing', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.apqtype.apqtypeuiconfig.apqprocessing', {
                "url":      '/apqprocessing',
                "template": '<apqprocessing></apqprocessing>'
            });
    })
    .directive('apqtypeuiconfigapqprocessing', apqTypeUiConfigApqProcessingComponent);
    // .factory('apqProcessingService', apqProcessingService.factory);

export default apqTypeUiConfigApqProcessing;