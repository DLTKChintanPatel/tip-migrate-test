// LINT_TAG 4FE69F29B640BB4E54DF4189C1BB62FDEE561F49139FEF5FF098F1275AD79F8B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import logEventsComponent from './logEvents.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../grid/grid';
import messageDialogBox from '../messageDialogBox/messageDialogBox';
import logEventsService from './logEvents.svc';
import logEventsQuery from './logEventsQuery/logEventsQuery';
import logEventsList from './logEventsList/logEventsList';
import logEventsLogEvent from './logEventsLogEvent/logEventsLogEvent';
import logEventsViewEvent from './logEventsViewEvent/logEventsViewEvent';
import logEventsDomain from './logEvents.domain';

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
    .factory('logEventsService', logEventsService.factory);
export default logEvents;
