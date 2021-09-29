// LINT_TAG 484A6D6665A9426835B65E45A229C35616BC14B8BA3F8EECF87BC736E7486F51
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