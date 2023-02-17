// LINT_TAG CB74745AFD13CB1FC8FE9BB49347CC5C7651B7BD4D0EFC9D1CC356968688EEAA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import agentLogComponent from './agentLog.component';
import agentLogService from './agentLog.svc';
let agentLog = angular.module('businessunitriroutingsagentlog', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitriroutings.agentlog', {
                //"abstract": true,
                "url":      '/agentlog',
                "template": '<riroutingsagentlog></riroutingsagentlog>'
            } );
    } )
    .directive( 'riroutingsagentlog', agentLogComponent )
    .factory( 'riRoutingsAgentLogService', agentLogService.factory );
export default agentLog;
