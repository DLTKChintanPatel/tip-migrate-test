// LINT_TAG 67D59DD88D8445D449F9653AF4FC30EC56D4BBD768B0FB7F130A2E4843EF6EEF
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import apqClosureService from '../../../../../apqClosure/apqClosure.svc';
import template from '../../../../../apqClosure/apqClosure.html!text';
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
    .factory('apqClosureService', apqClosureService.factory);

export default apqTypeUiConfigApqClosure;