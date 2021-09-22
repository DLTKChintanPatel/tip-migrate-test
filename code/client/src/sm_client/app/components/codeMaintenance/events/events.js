// LINT_TAG EC1DFEE1E8F960D57B59715A30F380DCF6B5F058733255B77DC1A457D3F213D5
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
import eventsDomain from './events.domain';

import 'angular-ui-sortable';

let events = angular.module('events', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
    eventsQuery.name,
    eventsList.name,
    eventsFormView.name,
    eventsPartNumberRelation.name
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