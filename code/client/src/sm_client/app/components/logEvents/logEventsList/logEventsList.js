// LINT_TAG 7DACC3099AE684F14D23265253786097BE6BBC0FC77AB8C4374562BED7EAB84B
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