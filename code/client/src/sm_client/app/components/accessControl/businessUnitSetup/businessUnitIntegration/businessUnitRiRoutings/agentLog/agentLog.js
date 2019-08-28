// LINT_TAG 4287DF55413EE30AEB886B869E67BB42D461AB5487DA03CE21A7600E0FB7572A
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
