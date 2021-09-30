// LINT_TAG 9B5BDDF46EAB8B6AD986568AF35DC968A6D466D1136DEAB6D23777FD0C37AB4C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import logEventsCreateViewService from '../../../logEvents/logEventsCreateView/logEventsCreateView.svc';
import controller from '../../../logEvents/logEventsCreateView/logEventsCreateView.controller';
import template from '../../../logEvents/logEventsCreateView/logEventsCreateView.html!text';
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
    .factory( 'logEventsCreateViewService', logEventsCreateViewService.factory );
export default eventsuiconfig;