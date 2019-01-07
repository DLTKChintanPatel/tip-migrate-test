// LINT_TAG 73241F5230AE68ADAA981A860DB232E32EE88F71C613A6E7CF79F14A0A7CFA9F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import manufacturerFormViewComponent from './manufacturerFormView.component';
import manufacturerFormViewService from './manufacturerFormView.svc';

let manufacturerFormView = angular.module('manufacturerFormView', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.manufacturer.manufacturerformview', {
                url: '/manufacturerformview',
                template: '<manufacturerformview></manufacturerformview>'
            });
    })
    .directive('manufacturerformview', manufacturerFormViewComponent)
    .factory('manufacturerFormViewService', manufacturerFormViewService.factory);

export default manufacturerFormView;
