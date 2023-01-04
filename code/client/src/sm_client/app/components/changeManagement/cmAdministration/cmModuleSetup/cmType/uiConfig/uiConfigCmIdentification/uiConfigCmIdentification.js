// LINT_TAG EB53A1CC48969ECD24258333F9104A52C21A3EB814832AABC2DFB015337D0EA5
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../../../grid/grid';
import cmIdentificationService from '../../../../../cmIdentification/cmIdentification.svc';
import template from '../../../../../cmIdentification/cmIdentification.html-modified.js';
import controller from '../../../../../cmIdentification/cmIdentification.controller';

let cmTypeUiConfigCmIdentificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let cmTypeUiConfigCmIdentification = angular.module('cmTypeUiConfigCmIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    Grid.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cmtype.cmtypeuiconfig.cmidentification', {
                "url":      '/cmidentification',
                "template": '<cmidentification></cmidentification>'
            });
    })
    .directive('cmtypeuiconfigcmidentification', cmTypeUiConfigCmIdentificationComponent)
    .factory('cmIdentificationService', cmIdentificationService.factory);

export default cmTypeUiConfigCmIdentification;