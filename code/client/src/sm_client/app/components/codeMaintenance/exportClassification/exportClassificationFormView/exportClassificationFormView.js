// LINT_TAG E29EFD9894BAE4201030260833E435823B9A10A0A4B1B277114B506722C6E882
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
