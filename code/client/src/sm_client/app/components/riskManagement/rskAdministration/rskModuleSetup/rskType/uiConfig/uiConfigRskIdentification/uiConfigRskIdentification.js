// LINT_TAG EB53A1CC48969ECD24258333F9104A52C21A3EB814832AABC2DFB015337D0EA5
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../../../../grid/grid';
import rskIdentificationService from '../../../../../rskIdentification/rskIdentification.svc';
import template from '../../../../../rskIdentification/rskIdentification.html!text';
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