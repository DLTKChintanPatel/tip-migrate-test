// LINT_TAG E8F7081629188348D4A3F7F34D9DB0379007416A74B275EFDB21CB08A96DD863
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import logEventsComponent from './logEvents.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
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
    messageDialogBox.name,
    logEventsQuery.name,
    logEventsList.name,
    logEventsLogEvent.name,
    logEventsViewEvent.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.logEvents', {
                "abstract": false,
                "url":      '/logEvents',
                "params":   {
                    "accessType": null,
                },
                "template": '<logEvents></logEvents>'
            });
    })
    .directive('logEvents', logEventsComponent)
    .factory('logEventsDomain', logEventsDomain.factory)
    .factory('logEventsService', logEventsService.factory);
export default logEvents;