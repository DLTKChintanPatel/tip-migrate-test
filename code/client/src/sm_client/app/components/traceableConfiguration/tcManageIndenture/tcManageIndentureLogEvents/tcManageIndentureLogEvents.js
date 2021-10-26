// LINT_TAG 16D8EDF6C0ED53E084F79637B70410BDB46734F7A3BDDA6B0148DBA89FAC2605
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import logEventsLogEventService from '../../../logEvents/logEventsLogEvent/logEventsLogEvent.svc';
import controller from '../../../logEvents/logEventsLogEvent/logEventsLogEvent.controller';
import template from '../../../logEvents/logEventsLogEvent/logEventsLogEvent.html!text';
import logEventsDomain from '../../../logEvents/logEvents.domain';

let eventsUiConfigComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "inTraceableConfiguration": '=',
            "currentSelectedRecord":    '='
        },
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
    .directive( 'tcmanageindenturelogevents', eventsUiConfigComponent )
    .factory( 'logeventsdomain', logEventsDomain.factory )
    .factory( 'logEventsLogEventService', logEventsLogEventService.factory );
export default tcmanageindenturelogevents;
