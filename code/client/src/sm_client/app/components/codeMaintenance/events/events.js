// LINT_TAG D46FAA93EC19580364C3F01A357B36F9BD19FEEA11F46295E9D960EC69A2C05D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import eventsComponent from './events.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import eventsService from './events.svc';
import eventsQuery from './eventsQuery/eventsQuery';
import eventsList from './eventsList/eventsList';
import eventsFormView from './eventsFormView/eventsFormView';
import eventsPartNumberRelation from './eventsPartNumberRelation/eventsPartNumberRelation';
import eventsSegmentRelation from './eventsSegmentRelation/eventsSegmentRelation';
import eventsDomain from './events.domain';

import 'angular-ui-sortable';

let events = angular.module('events', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
    eventsQuery.name,
    eventsList.name,
    eventsFormView.name,
    eventsPartNumberRelation.name,
    eventsSegmentRelation.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.events', {
                "abstract": false,
                "url":      '/events',
                "params":   {
                    "accessType": null,
                },
                "template": '<events></events>'
            });
    })
    .directive('events', eventsComponent)
    .factory('eventsdomain', eventsDomain.factory)
    .factory('eventsservice', eventsService.factory);
export default events;