// LINT_TAG 3475893DA7FA0B9B963C34FB21529559E6EE0CA2463B26F41B9D964130EF77B3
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