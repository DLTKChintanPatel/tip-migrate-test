// LINT_TAG E60145E7EE58AE1D6C837CC3475A3BF0FD0715CE209523F6EEA980161A7FE41A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../grid/grid';
import logEventsQueryComponent from './logEventsQuery.component';
import logEventsQueryService from './logEventsQuery.svc';

let logEventsQuery = angular.module('logEventsQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.logevents.logeventsquery', {
                "url":      '/logEventsquery',
                "template": '<logEventsquery></logEventsquery>'
            });
    })
    .directive('logEventsquery', logEventsQueryComponent)
    .factory('logEventsQueryService', logEventsQueryService.factory);

export default logEventsQuery;