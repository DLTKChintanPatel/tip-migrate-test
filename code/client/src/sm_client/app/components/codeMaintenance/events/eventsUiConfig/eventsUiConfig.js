// LINT_TAG E6980A99DFB77017397EE5CB8689C806634F5A8AB933B2E67DD4B32651658D9A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import logEventsViewEventService from '../../../logEvents/logEventsViewEvent/logEventsViewEvent.svc';
import controller from '../../../logEvents/logEventsViewEvent/logEventsViewEvent.controller';
import template from '../../../logEvents/logEventsViewEvent/logEventsViewEvent.html!text';
import logEventsDomain from '../../../logEvents/logEvents.domain';
import eventsDomain from './../events.domain';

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
    .factory( 'logEventsViewEventService', logEventsViewEventService.factory )
    .factory( 'eventsdomain', eventsDomain.factory );

export default eventsuiconfig;
