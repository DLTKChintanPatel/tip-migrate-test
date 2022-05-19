// LINT_TAG BFF01C16FC2D0879FF3831351673F6642B090A2B4AD2C89795CA8B5CD69E4452
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../../../../grid/grid';
import fmeIdentificationService from '../../../../../fmeIdentification/fmeIdentification.svc';
import template from '../../../../../fmeIdentification/fmeIdentification.html-modified.js';
import controller from '../../../../../fmeIdentification/fmeIdentification.controller';

let fmeTypeUiConfigFmeIdentificationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let fmeTypeUiConfigFmeIdentification = angular.module('fmeTypeUiConfigFmeIdentification', [
    'ui.router', 'dx', 'ngSanitize', 'app.common',
    Grid.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fmetype.fmetypeuiconfig.fmeidentification', {
                "url":      '/fmeidentification',
                "template": '<fmeidentification></fmeidentification>'
            });
    })
    .directive('fmetypeuiconfigfmeidentification', fmeTypeUiConfigFmeIdentificationComponent)
    .factory('fmeIdentificationService', fmeIdentificationService.factory);

export default fmeTypeUiConfigFmeIdentification;