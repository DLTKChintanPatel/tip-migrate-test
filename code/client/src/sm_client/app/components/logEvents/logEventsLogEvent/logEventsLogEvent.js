// LINT_TAG 3ED8D5A625B39AD51D1771057D999F66727FBE0CAB5F64D4D30DDA28E8F5E05D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../grid/grid';
import logEventsLogEventComponent from './logEventsLogEvent.component';
import logEventsLogEventService from './logEventsLogEvent.svc';

let logEventsLogEvent = angular.module('logEventsLogEvent', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.logevents.logeventslogevent', {
                "url":      '/logEventslist',
                "template": '<logEventslist></logEventslist>'
            });
    })
    .directive('logEventslist', logEventsLogEventComponent)
    .factory('logEventsLogEventService', logEventsLogEventService.factory);

export default logEventsLogEvent;