// LINT_TAG 9424EDCEFB4B0407035C4153B1C57E21ABBB266A66AE0CE96EC54222CAA6ABD8
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeClosureService from '../../../../../fmeClosure/fmeClosure.svc';
import template from '../../../../../fmeClosure/fmeClosure.html-modified.js';
import controller from '../../../../../fmeClosure/fmeClosure.controller';

let fmeTypeUiConfigFmeClosureComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let fmeTypeUiConfigFmeClosure = angular.module('fmeTypeUiConfigFmeClosure', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fmetype.fmetypeuiconfig.fmeclosure', {
                "url":      '/fmeclosure',
                "template": '<fmeclosure></fmeclosure>'
            });
    })
    .directive('fmetypeuiconfigfmeclosure', fmeTypeUiConfigFmeClosureComponent)
    .factory('fmeClosureService', fmeClosureService.factory);

export default fmeTypeUiConfigFmeClosure;