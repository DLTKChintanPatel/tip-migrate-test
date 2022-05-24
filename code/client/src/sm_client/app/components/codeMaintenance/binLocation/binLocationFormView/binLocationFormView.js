// LINT_TAG 83258D32BCA399BB5F093B994BB3B1248D1406DAA021F0CFFC3B2BC1E9DD897F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import binLocationFormViewComponent from './binLocationFormView.component';
import binLocationFormViewService from './binLocationFormView.svc';

let binLocationFormView = angular.module('binLocationFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.binlocation.binlocationformview', {
                "url":      '/binlocationformview',
                "template": '<binlocationformview></binlocationformview>'
            });
    })
    .directive('binlocationformview', binLocationFormViewComponent)
    .factory('binLocationFormViewService', binLocationFormViewService.factory);

export default binLocationFormView;