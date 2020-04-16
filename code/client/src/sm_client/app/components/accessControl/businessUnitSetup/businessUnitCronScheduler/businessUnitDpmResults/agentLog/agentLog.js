// LINT_TAG 7BFF45324191135A0358AEDD0DA6728D0A8BAA6E74F62339673FFA99899BD3CC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import agentLogComponent from './agentLog.component';
import agentLogService from './agentLog.svc';
let agentLog = angular.module('businessunitdpmresultsagentlog', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitdpmresults.agentlog', {
                //"abstract": true,
                "url":      '/agentlog',
                "template": '<businessunitdpmresultsagentlog></businessunitdpmresultsagentlog>'
            } );
    } )
    .directive( 'businessunitdpmresultsagentlog', agentLogComponent )
    .factory( 'dpmResultsAgentLogService', agentLogService.factory );
export default agentLog;
