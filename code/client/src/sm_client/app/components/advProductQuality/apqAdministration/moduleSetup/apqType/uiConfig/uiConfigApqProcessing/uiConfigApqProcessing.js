// LINT_TAG CC58B64AD5378FCCF762C8EB5F3F9CA2A5585120D2847BA2E59E489932ABD16C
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
    .directive('apqtypeuiconfigapqprocessing', apqTypeUiConfigApqProcessingComponent)
    // .factory('apqProcessingService', apqProcessingService.factory);

export default apqTypeUiConfigApqProcessing;