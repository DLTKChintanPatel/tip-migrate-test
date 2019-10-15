// LINT_TAG B7E2CF1204867AB761844A1A2A00F08B2E0F780FB14C3B89DA17EEE271BBC9CF
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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