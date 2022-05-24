// LINT_TAG 4AC1D9CBEAF2D845134B0FA212BF073F76A9897BF799CEA02BBC40BF1A3EF99F
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import sfeWorkOrderPriorityQueryComponent from './sfeWorkOrderPriorityQuery.component';
import sfeWorkOrderPriorityQueryService from './sfeWorkOrderPriorityQuery.svc';

let sfeWorkOrderPriorityQuery = angular.module('sfeWorkOrderPriorityQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.sfeworkorderpriority.sfeworkorderpriorityquery', {
                "url":      '/sfeworkorderpriorityquery',
                "template": '<sfeworkorderpriorityquery></sfeworkorderpriorityquery>'
            });
    })
    .directive('sfeworkorderpriorityquery', sfeWorkOrderPriorityQueryComponent)
    .factory('sfeWorkOrderPriorityQueryService', sfeWorkOrderPriorityQueryService.factory);

export default sfeWorkOrderPriorityQuery;