// LINT_TAG BC862533D1A8C562034AAFDFABF540A70DE125564DE87A03FE509655FA2C4C8C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import logEventsViewEventService from '../../../logEvents/logEventsViewEvent/logEventsViewEvent.svc';
import controller from '../../../logEvents/logEventsViewEvent/logEventsViewEvent.controller';
import template from '../../../logEvents/logEventsViewEvent/logEventsViewEvent.html!text';
import logEventsDomain from '../../../logEvents/logEvents.domain';

let eventsUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let eventsuiconfig = angular.module( 'eventsuiconfig', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.codemaintenance.events.eventsuiconfig', {
                //"abstract": true,
                "url":      '/eventsuiconfig',
                "template": '<eventsuiconfig></eventsuiconfig>'
            } );
    } )
    .directive( 'eventsuiconfig', eventsUiConfigComponent )
    .factory( 'logeventsdomain', logEventsDomain.factory )
    .factory( 'logEventsViewEventService', logEventsViewEventService.factory );
export default eventsuiconfig;