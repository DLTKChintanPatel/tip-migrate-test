// LINT_TAG 1D51C73054BF318A5828126A1A4EC41272808A21A518071ADC447303FFBFDFE9
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
// import apqClosureService from '../../../../../apqClosure/apqClosure.svc';
import template from '../../../../../apqClosure/apqClosure.html-modified.js';
import controller from '../../../../../apqClosure/apqClosure.controller';

let apqTypeUiConfigApqClosureComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let apqTypeUiConfigApqClosure = angular.module('apqTypeUiConfigApqClosure', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.apqtype.apqtypeuiconfig.apqclosure', {
                "url":      '/apqclosure',
                "template": '<apqclosure></apqclosure>'
            });
    })
    .directive('apqtypeuiconfigapqclosure', apqTypeUiConfigApqClosureComponent)
    // .factory('apqClosureService', apqClosureService.factory);

export default apqTypeUiConfigApqClosure;