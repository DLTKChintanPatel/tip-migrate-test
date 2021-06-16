// LINT_TAG 1D51C73054BF318A5828126A1A4EC41272808A21A518071ADC447303FFBFDFE9
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskClosureService from '../../../../../rskClosure/rskClosure.svc';
import template from '../../../../../rskClosure/rskClosure.html!text';
import controller from '../../../../../rskClosure/rskClosure.controller';

let rskTypeUiConfigRskClosureComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let rskTypeUiConfigRskClosure = angular.module('rskTypeUiConfigRskClosure', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktypeuiconfig.rskclosure', {
                "url":      '/rskclosure',
                "template": '<rskclosure></rskclosure>'
            });
    })
    .directive('rsktypeuiconfigrskclosure', rskTypeUiConfigRskClosureComponent)
    .factory('rskClosureService', rskClosureService.factory);

export default rskTypeUiConfigRskClosure;