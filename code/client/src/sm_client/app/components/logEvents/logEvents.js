// LINT_TAG 34829C19A258474B9F6C245D115FC2D2B70A1E999EDAAAEE75EB6AD3B90BC1F4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import logEventsComponent from './logEvents.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../grid/grid';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import logEventsService from './logEvents.svc';
import logEventsQuery from './logEventsQuery/logEventsQuery';
import logEventsList from './logEventsList/logEventsList';
import logEventsLogEvent from './logEventsLogEvent/logEventsLogEvent';
import logEventsViewEvent from './logEventsViewEvent/logEventsViewEvent';
import logEventsDomain from './logEvents.domain';
//import eventsDomain from './../codeMaintenance/events/events.domain';

import 'angular-ui-sortable';

let logEvents = angular.module('logEvents', [
    'ui.router',
    'ui.bootstrap',
    'grid',
    messageDialogBox.name,
    logEventsQuery.name,
    logEventsList.name,
    logEventsLogEvent.name,
    logEventsViewEvent.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.logevents', {
                "abstract": false,
                "url":      '/logevents',
                "params":   {
                    "accessType": null,
                },
                "template": '<logevents></logevents>'
            });
    })
    .directive('logevents', logEventsComponent)
    .factory('logeventsdomain', logEventsDomain.factory)
    //.factory( 'eventsdomain', eventsDomain.factory )
    .factory('logEventsService', logEventsService.factory);
export default logEvents;
