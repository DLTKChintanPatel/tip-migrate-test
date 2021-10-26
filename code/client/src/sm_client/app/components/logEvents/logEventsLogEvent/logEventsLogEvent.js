// LINT_TAG BA802CF39F182FE5A3867031B6F261E086C8378BF2192DD98D91AB9E7BDF3E5D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import logEventsLogEventComponent from './logEventsLogEvent.component';
import logEventsLogEventService from './logEventsLogEvent.svc';

let logEventsLogEvent = angular.module('logEventsLogEvent', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.logevents.logeventslogevent', {
                "url":      '/logeventslogevent',
                "template": '<logeventslogevent></logeventslogevent>'
            });
    })
    .directive('logeventslogevent', logEventsLogEventComponent)
    .factory('logEventsLogEventService', logEventsLogEventService.factory);

export default logEventsLogEvent;
