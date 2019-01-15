// LINT_TAG 2B462E42EB67D67A656AF0FF817AB6BF53DCEA0F73BE23A4A70D0A02E5BE85D6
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
