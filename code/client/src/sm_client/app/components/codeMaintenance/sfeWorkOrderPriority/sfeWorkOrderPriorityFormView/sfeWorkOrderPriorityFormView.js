// LINT_TAG 6F906CDD4E075CCD7C843B2669F6B66B9D331B54D677C090D818CD4F5ACD0FC7
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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