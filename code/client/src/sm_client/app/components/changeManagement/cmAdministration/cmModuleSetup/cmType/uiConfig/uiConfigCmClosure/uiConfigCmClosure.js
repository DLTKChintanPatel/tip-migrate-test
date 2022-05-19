// LINT_TAG 7364BF931A778D792D7AC7B5A430C854249B99D37AACFCA30D97F6F817B8E3B3
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../../../../../grid/grid';
import cmClosureService from '../../../../../cmClosure/cmClosure.svc';
import template from '../../../../../cmClosure/cmClosure.html-modified.js';
import controller from '../../../../../cmClosure/cmClosure.controller';

let cmTypeUiConfigCmClosureComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let cmTypeUiConfigCmClosure = angular.module('cmTypeUiConfigCmClosure', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    Grid.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider.state('app.cmtype.cmtypeuiconfig.cmclosure', {
            "url":      '/cmclosure',
            "template": '<cmclosure></cmclosure>'
        });
    })
    .directive('cmtypeuiconfigcmclosure', cmTypeUiConfigCmClosureComponent)
    .factory('cmClosureService', cmClosureService.factory);

export default cmTypeUiConfigCmClosure;