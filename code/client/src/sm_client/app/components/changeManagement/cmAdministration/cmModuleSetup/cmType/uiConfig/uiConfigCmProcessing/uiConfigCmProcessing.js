// LINT_TAG 9A4126415EED4CDEEC6EF886EE63B26DFB94B647DEC2101AF818954567DCA8B5
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../../../../../grid/grid';
import cmProcessingService from '../../../../../cmProcessing/cmProcessing.svc';
import template from '../../../../../cmProcessing/cmProcessing.html!text';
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