// LINT_TAG 34628FF3F6E9C4CB5A1C8BF2F06B1B233F91B83FF93E19C398CA9418816CDDC3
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
    .directive('apqtypeuiconfigapqclosure', apqTypeUiConfigApqClosureComponent);
    // .factory('apqClosureService', apqClosureService.factory);

export default apqTypeUiConfigApqClosure;