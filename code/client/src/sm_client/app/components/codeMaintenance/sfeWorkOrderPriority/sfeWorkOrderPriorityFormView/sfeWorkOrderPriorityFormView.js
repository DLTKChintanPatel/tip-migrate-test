// LINT_TAG 6DE6BA051A5FDACAFC1A1FA789DA94352D133B13986A5E350CA5CC41DD36E0D2
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import sfeWorkOrderPriorityFormViewComponent from './sfeWorkOrderPriorityFormView.component';
import sfeWorkOrderPriorityFormViewService from './sfeWorkOrderPriorityFormView.svc';

let sfeWorkOrderPriorityFormView = angular.module('sfeWorkOrderPriorityFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.sfeworkorderpriority.sfeworkorderpriorityformview', {
                "url":      '/sfeworkorderpriorityformview',
                "template": '<sfeworkorderpriorityformview></sfeworkorderpriorityformview>'
            });
    })
    .directive('sfeworkorderpriorityformview', sfeWorkOrderPriorityFormViewComponent)
    .factory('sfeWorkOrderPriorityFormViewService', sfeWorkOrderPriorityFormViewService.factory);

export default sfeWorkOrderPriorityFormView;