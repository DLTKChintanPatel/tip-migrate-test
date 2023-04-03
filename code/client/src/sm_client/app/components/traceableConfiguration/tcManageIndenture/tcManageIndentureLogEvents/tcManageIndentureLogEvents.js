// LINT_TAG B7E4378951F70706F20ABBE8D1C104570630E00E7FCBA9B7FDB04FCCD5F02028
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
//import logEventsLogEventService from '../../../logEvents/logEventsLogEvent/logEventsLogEvent.svc';
//import controller from '../../../logEvents/logEventsLogEvent/logEventsLogEvent.controller';
//import template from '../../../logEvents/logEventsLogEvent/logEventsLogEvent.html-modified.js';
//import logEventsDomain from '../../../logEvents/logEvents.domain';
//import eventsDomain from './../../../codeMaintenance/events/events.domain';

let logEventsLogEventComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let tcmanageindenturelogevents = angular.module( 'tcmanageindenturelogevents', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcmanageindenture.tcmanageindenturelogevents', {
                //"abstract": true,
                "url":      '/tcmanageindenturelogevents',
                "template": '<tcmanageindenturelogevents></tcmanageindenturelogevents>'
            } );
    } )
    //TODO migration: need to add migrated logEvents domain
    .directive( 'tcmanageindenturelogevents', logEventsLogEventComponent );
    //.factory( 'logeventsdomain', logEventsDomain.factory )
    //.factory( 'eventsdomain', eventsDomain.factory )
    //.factory( 'logEventsLogEventService', logEventsLogEventService.factory );

export default tcmanageindenturelogevents;
