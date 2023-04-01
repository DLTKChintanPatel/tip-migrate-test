// LINT_TAG DE996DADA0C0813CEBDE3B8697E89860A075EC43718CDBD2F616F9145241179
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
//import logEventsViewEventService from '../../../logEvents/logEventsViewEvent/logEventsViewEvent.svc';
//import controller from '../../../logEvents/logEventsViewEvent/logEventsViewEvent.controller';
//import template from '../../../logEvents/logEventsViewEvent/logEventsViewEvent.html-modified.js';
//import logEventsDomain from '../../../logEvents/logEvents.domain';
//import eventsDomain from './../../../codeMaintenance/events/events.domain';
let tcManageIndentureViewEventComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let tcManageIndentureViewEvent = angular.module( 'tcmanageindentureviewevent', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.traceableconfiguration.tcmanageindenture.tcmanageindentureviewevent', {
                //"abstract": true,
                "url":      '/tcmanageindentureviewevent',
                "template": '<tcmanageindentureviewevent></tcmanageindentureviewevent>'
            } );
    } )
    .directive( 'tcmanageindentureviewevent', tcManageIndentureViewEventComponent );
    //.factory( 'logeventsdomain', logEventsDomain.factory )
    //.factory( 'eventsdomain', eventsDomain.factory )
    //.factory( 'logEventsViewEventService', logEventsViewEventService.factory );
    //TODO migration: need to add migrated logEvents domain

export default tcManageIndentureViewEvent;