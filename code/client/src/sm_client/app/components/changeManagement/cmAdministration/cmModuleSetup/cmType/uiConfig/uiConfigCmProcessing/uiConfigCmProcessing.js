// LINT_TAG 7364BF931A778D792D7AC7B5A430C854249B99D37AACFCA30D97F6F817B8E3B3
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../../../../../grid/grid';
import cmProcessingService from '../../../../../cmProcessing/cmProcessing.svc';
import template from '../../../../../cmProcessing/cmProcessing.html-modified.js';
import controller from '../../../../../cmProcessing/cmProcessing.controller';

let cmTypeUiConfigCmProcessingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let cmTypeUiConfigCmProcessing = angular.module('cmTypeUiConfigCmProcessing', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    Grid.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider.state('app.cmtype.cmtypeuiconfig.cmprocessing', {
            "url":      '/cmprocessing',
            "template": '<cmprocessing></cmprocessing>'
        });
    })
    .directive('cmtypeuiconfigcmprocessing', cmTypeUiConfigCmProcessingComponent)
    .factory('cmProcessingService', cmProcessingService.factory);

export default cmTypeUiConfigCmProcessing;