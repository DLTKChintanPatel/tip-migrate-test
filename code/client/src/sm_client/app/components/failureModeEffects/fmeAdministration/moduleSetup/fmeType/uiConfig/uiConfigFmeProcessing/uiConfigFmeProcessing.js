// LINT_TAG C1C3858FAE106F96CFF3DE11FD9CFD8BB474874ACEF052697742D412958EEC66
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fmeProcessingService from '../../../../../fmeProcessing/fmeProcessing.svc';
import template from '../../../../../fmeProcessing/fmeProcessing.html-modified.js';
import controller from '../../../../../fmeProcessing/fmeProcessing.controller';

let fmeTypeUiConfigFmeProcessingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let fmeTypeUiConfigFmeProcessing = angular.module('fmeTypeUiConfigFmeProcessing', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fmetype.fmetypeuiconfig.fmeprocessing', {
                "url":      '/fmeprocessing',
                "template": '<fmeprocessing></fmeprocessing>'
            });
    })
    .directive('fmetypeuiconfigfmeprocessing', fmeTypeUiConfigFmeProcessingComponent)
    .factory('fmeProcessingService', fmeProcessingService.factory);

export default fmeTypeUiConfigFmeProcessing;