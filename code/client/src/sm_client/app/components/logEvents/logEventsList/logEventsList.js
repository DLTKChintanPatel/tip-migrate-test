// LINT_TAG 986ADB9E349204D8CC03A2F3E7A3573E1C9B15D27DE94974F67730EAE7D4D72
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../grid/grid';
import logEventsListComponent from './logEventsList.component';
import logEventsListService from './logEventsList.svc';

let logEventsList = angular.module('logEventsList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.logevents.logeventslist', {
                "url":      '/logEventslist',
                "template": '<logEventslist></logEventslist>'
            });
    })
    .directive('logEventslist', logEventsListComponent)
    .factory('logEventsListService', logEventsListService.factory);

export default logEventsList;