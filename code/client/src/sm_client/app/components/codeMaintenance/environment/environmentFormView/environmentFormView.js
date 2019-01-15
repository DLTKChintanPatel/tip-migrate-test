// LINT_TAG FE5017709460A7F1DD6FE9DB4C0B93407A742D13BF67FC87CEB39A09505BD434
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import environmentFormViewComponent from './environmentFormView.component';
import environmentFormViewService from './environmentFormView.svc';

let environmentFormView = angular.module('environmentFormView', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.environment.environmentformview', {
                url: '/environmentformview',
                template: '<environmentformview></environmentformview>'
            });
    })
    .directive('environmentformview', environmentFormViewComponent)
    .factory('environmentFormViewService', environmentFormViewService.factory);

export default environmentFormView;
