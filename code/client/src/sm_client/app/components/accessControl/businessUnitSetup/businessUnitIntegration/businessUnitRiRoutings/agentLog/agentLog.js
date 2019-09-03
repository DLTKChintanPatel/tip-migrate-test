// LINT_TAG E08FB2E924228AA2A7EB34D50E6B0704FD8A4363C8F2BE60AA72EB5A5BEBCDAD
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
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitriroutings.agentlog', {
                //"abstract": true,
                "url":      '/agentlog',
                "template": '<riroutingsagentlog></riroutingsagentlog>'
            } );
    } )
    .directive( 'riroutingsagentlog', agentLogComponent )
    .factory( 'riRoutingsAgentLogService', agentLogService.factory );
export default agentLog;
