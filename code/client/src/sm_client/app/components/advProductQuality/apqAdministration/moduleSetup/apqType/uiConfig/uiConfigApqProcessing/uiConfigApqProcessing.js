// LINT_TAG 96CCA757C7A04D5747DBE69E0B75588040980E108D4CFFB70DEA228FDBAC96D7
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import apqProcessingService from '../../../../../apqProcessing/apqProcessing.svc';
import template from '../../../../../apqProcessing/apqProcessing.html!text';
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
    .factory('apqProcessingService', apqProcessingService.factory);

export default apqTypeUiConfigApqProcessing;