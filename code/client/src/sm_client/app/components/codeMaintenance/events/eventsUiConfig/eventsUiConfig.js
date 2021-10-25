// LINT_TAG 1EF64C6CA9A17EF1DCDE881D2FA526717CC2D1761B14B613CA67CFA1EDEEDD2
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