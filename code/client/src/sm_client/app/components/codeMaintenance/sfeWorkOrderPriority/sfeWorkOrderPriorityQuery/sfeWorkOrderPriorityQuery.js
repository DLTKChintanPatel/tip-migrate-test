// LINT_TAG 9456BE16E8A0FC70EBF5B0EB12039F15554127502E865EAC3F051A89595E330B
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