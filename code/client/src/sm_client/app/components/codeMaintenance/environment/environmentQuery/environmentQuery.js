// LINT_TAG 181F25E72AC9C12E7E6FB7028274359B5C74B1FFE017D383ADABE18BF37C0131
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
