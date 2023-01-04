// LINT_TAG A5D13D024BA2F92725ACB47E1950C6EBA265B24B80C7BE321F505D58F2B1D61F
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import rskClosureService from '../../../../../rskClosure/rskClosure.svc';
import template from '../../../../../rskClosure/rskClosure.html-modified.js';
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