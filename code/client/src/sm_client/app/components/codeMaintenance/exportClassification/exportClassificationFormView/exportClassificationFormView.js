// LINT_TAG 5062C6E0415A282F29D3561E6323B41ABC125A29769A1198A510D3C13FD28B64
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import exportClassificationFormViewComponent from './exportClassificationFormView.component';
import exportClassificationFormViewService from './exportClassificationFormView.svc';

let exportClassificationFormView = angular.module('exportClassificationFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.exportclassification.exportclassificationformview', {
                "url":      '/exportclassificationformview',
                "template": '<exportclassificationformview></exportclassificationformview>'
            });
    })
    .directive('exportclassificationformview', exportClassificationFormViewComponent)
    .factory('exportClassificationFormViewService', exportClassificationFormViewService.factory);

export default exportClassificationFormView;
