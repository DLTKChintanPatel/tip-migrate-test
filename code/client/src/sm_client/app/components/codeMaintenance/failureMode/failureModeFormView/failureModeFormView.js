// LINT_TAG 67916553150249A272F75FF605029008DD98A9FFAB68BE0705E46969B5059F2B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import failureModeFormViewComponent from './failureModeFormView.component';
import failureModeFormViewService from './failureModeFormView.svc';

let failureModeFormView = angular.module('failureModeFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.failuremode.failuremodeformview', {
                "url":      '/failuremodeformview',
                "template": '<failuremodeformview></failuremodeformview>'
            });
    })
    .directive('failuremodeformview', failureModeFormViewComponent)
    .factory('failureModeFormViewService', failureModeFormViewService.factory);

export default failureModeFormView;