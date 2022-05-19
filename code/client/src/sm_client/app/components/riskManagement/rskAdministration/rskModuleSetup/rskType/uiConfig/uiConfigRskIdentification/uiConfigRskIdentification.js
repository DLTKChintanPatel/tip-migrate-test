// LINT_TAG E9F03EE021736102616E4621F33D6758975BCEE0BAC187E66F499285623D88B7
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../../../grid/grid';
import rskIdentificationService from '../../../../../rskIdentification/rskIdentification.svc';
import template from '../../../../../rskIdentification/rskIdentification.html-modified.js';
import controller from '../../../../../rskIdentification/rskIdentification.controller';

let rskTypeUiConfigRskIdentificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let rskTypeUiConfigRskIdentification = angular.module('rskTypeUiConfigRskIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    Grid.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktypeuiconfig.rskidentification', {
                "url":      '/rskidentification',
                "template": '<rskidentification></rskidentification>'
            });
    })
    .directive('rsktypeuiconfigrskidentification', rskTypeUiConfigRskIdentificationComponent)
    .factory('rskIdentificationService', rskIdentificationService.factory);

export default rskTypeUiConfigRskIdentification;