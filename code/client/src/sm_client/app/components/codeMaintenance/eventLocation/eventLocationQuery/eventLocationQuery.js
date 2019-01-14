// LINT_TAG 36DF0F8274AC9ABBB97D015C13D9FD42CF32762E3B64EF3949BFEC6D74C58077
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import eventLocationQueryComponent from './eventLocationQuery.component';
import eventLocationQueryService from './eventLocationQuery.svc';

let eventLocationQuery = angular.module('eventLocationQuery', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.eventlocation.eventlocationquery', {
                url: '/eventlocationquery',
                template: '<eventlocationquery></eventlocationquery>'
            });
    })
    .directive('eventlocationquery', eventLocationQueryComponent)
    .factory('eventLocationQueryService', eventLocationQueryService.factory);

export default eventLocationQuery;
