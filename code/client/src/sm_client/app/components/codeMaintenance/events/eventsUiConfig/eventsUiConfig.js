// LINT_TAG A16B709FB89FC2961285C78B01E490BE9266A930D45C0D564F8E0DF87D9F7A8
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