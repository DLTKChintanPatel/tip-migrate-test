// LINT_TAG 68A9666382265FEB5CE7F14D56AEB4B85249E594318175B94C3F8B49E0598C24
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import statisticalProcessControlComponent from './statisticalProcessControl.component';
import statisticalProcessControlDomain from './statisticalProcessControl.domain';
import spcParameters from './spcAdministration/spcModuleSetup/spcParameters/spcParameters';
import 'angular-ui-sortable';

let statisticalProcessControl = angular.module('app.statisticalprocesscontrol', [
        'ui.router',
        'ui.bootstrap',
        spcParameters.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.statisticalprocesscontrol', {
                abstract: true,
                url: '/statisticalprocesscontrol',
                template: '<statisticalprocesscontrol></statisticalprocesscontrol>'
            });
    })
    .directive('statisticalprocesscontrol', statisticalProcessControlComponent)
    .factory('statisticalProcessControlDomain', statisticalProcessControlDomain.factory);
export default statisticalProcessControl;
