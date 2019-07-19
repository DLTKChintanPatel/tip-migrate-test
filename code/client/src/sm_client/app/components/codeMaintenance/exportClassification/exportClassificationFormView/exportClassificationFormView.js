// LINT_TAG 2E3A07BED9FB8E7B610D345643CB74A37B49AE55004117F96BCCBA9CC4FB3B37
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
