// LINT_TAG DE996DADA0C0813CEBDE3B8697E89860A075EC43718CDBD2F616F9145241179
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import logEventsViewEventService from '../../../logEvents/logEventsViewEvent/logEventsViewEvent.svc';
import controller from '../../../logEvents/logEventsViewEvent/logEventsViewEvent.controller';
import template from '../../../logEvents/logEventsViewEvent/logEventsViewEvent.html-modified.js';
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
//    .factory( 'eventsdomain', eventsDomain.factory );

export default eventsuiconfig;
