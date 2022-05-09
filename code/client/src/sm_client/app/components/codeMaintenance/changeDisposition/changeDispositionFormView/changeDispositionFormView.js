// LINT_TAG 2AFFC24B0594B33D42DE146589AECB87F12944DF7C2BACBF5D2E2E36B824F81
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import changeDispositionFormViewComponent from './changeDispositionFormView.component';
import changeDispositionFormViewService from './changeDispositionFormView.svc';

let changeDispositionFormView = angular.module('changeDispositionFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.changedisposition.changedispositionformview', {
                "url":      '/changedispositionformview',
                "template": '<changedispositionformview></changedispositionformview>'
            });
    })
    .directive('changedispositionformview', changeDispositionFormViewComponent)
    .factory('changeDispositionFormViewService', changeDispositionFormViewService.factory);

export default changeDispositionFormView;