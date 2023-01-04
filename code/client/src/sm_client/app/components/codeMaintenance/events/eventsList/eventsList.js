// LINT_TAG 2385A6BF065D33DEBCD6C22FC87F00E9997832B3C0289A25C3FA1BD4600B543C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import eventsListComponent from './eventsList.component';
import eventsListService from './eventsList.svc';

let eventsList = angular.module('eventsList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.events.eventslist', {
                "url":      '/eventslist',
                "template": '<eventslist></eventslist>'
            });
    })
    .directive('eventslist', eventsListComponent)
    .factory('eventsListService', eventsListService.factory);

export default eventsList;