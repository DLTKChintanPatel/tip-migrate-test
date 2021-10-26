// LINT_TAG E155EE5FD9AB484D952E0C0F5B3A4ACD7D5D10BA0C62ADD30BC79A929DE7316
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import logEventsListComponent from './logEventsList.component';
import logEventsListService from './logEventsList.svc';

let logEventsList = angular.module('logEventsList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.logevents.logeventslist', {
                "url":      '/logeventslist',
                "template": '<logeventslist></logeventslist>'
            });
    })
    .directive('logeventslist', logEventsListComponent)
    .factory('logEventsListService', logEventsListService.factory);

export default logEventsList;