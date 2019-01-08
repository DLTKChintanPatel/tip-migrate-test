// LINT_TAG 7B91A8C10A69EB5A4B4653B31EC9CE42BAAFEC4326C5245B31904D38D81DD822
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
