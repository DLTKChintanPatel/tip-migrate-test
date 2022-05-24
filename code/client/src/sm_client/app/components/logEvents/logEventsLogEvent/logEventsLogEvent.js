// LINT_TAG A0863516692085646286632FDF6B9D4222C670B82A9A0568C8586A111A56CD66
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
