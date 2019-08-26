// LINT_TAG FB950F7B6DFE468D392F6F336870DCD3C62065A87FAEF9E7756C3FEF6FE85B25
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
    .factory( 'riroutingsAgentLogService', agentLogService.factory );
export default agentLog;
