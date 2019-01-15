// LINT_TAG 9866C158F04E6DE49F09F33FF1F7A6CF69819230B440ED87FCDF73E3492A6C77
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import environmentQueryComponent from './environmentQuery.component';
import environmentQueryService from './environmentQuery.svc';

let environmentQuery = angular.module('environmentQuery', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.environment.environmentquery', {
                url: '/environmentquery',
                template: '<environmentquery></environmentquery>'
            });
    })
    .directive('environmentquery', environmentQueryComponent)
    .factory('environmentQueryService', environmentQueryService.factory);

export default environmentQuery;
