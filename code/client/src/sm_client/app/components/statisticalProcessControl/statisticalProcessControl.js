// LINT_TAG A554AC38205860F9FB0C9DAE32AD62B3BC9DBD38BE51696EF0A61A991C040359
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

let statisticalProcessControl = angular.module('app.statisticalProcessControl', [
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
