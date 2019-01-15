// LINT_TAG 17E2A57EA06C1DD735782D27BB36F70FCD8C0B0C74A18CA0B55124E77F917462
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
