// LINT_TAG B10BB9EF783E0276E40CF5D4B95FF9F905ACD29C12E6B25B5FBEB36BF1A88BC0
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
import logEventsFormView from './logEventsFormView/logEventsFormView';
import logEventsPartNumberRelation from './logEventsPartNumberRelation/logEventsPartNumberRelation';
import logEventsSegmentRelation from './logEventsSegmentRelation/logEventsSegmentRelation';
import logEventsDomain from './logEvents.domain';

import 'angular-ui-sortable';

let logEvents = angular.module('logEvents', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
    logEventsQuery.name,
    logEventsList.name,
    logEventsFormView.name,
    logEventsPartNumberRelation.name,
    logEventsSegmentRelation.name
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
    .factory('logEventsdomain', logEventsDomain.factory)
    .factory('logEventsservice', logEventsService.factory);
export default logEvents;