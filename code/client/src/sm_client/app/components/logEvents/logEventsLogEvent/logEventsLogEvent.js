// LINT_TAG A79FFAA10CBC827A25825D471508752D66B5AD4AD3970EC53B127A18B2838D8D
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