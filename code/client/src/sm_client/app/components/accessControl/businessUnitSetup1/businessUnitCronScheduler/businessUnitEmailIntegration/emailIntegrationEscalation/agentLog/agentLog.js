// LINT_TAG 41412CEA25C8306AF27B9CDA284022FAF4B139C76EA0E14456F60E9D589C6B5A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import agentLogComponent from './agentLog.component';
import agentLogService from './agentLog.svc';
let agentLog = angular.module('emailIntegrationEscalationAgentLog', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitemailintegration.emailintegrationescalation.agentlog', {
                //"abstract": true,
                "url":      '/agentlog',
                "template": '<emailintegrationescalationagentlog></emailintegrationescalationagentlog>'
            } );
    } )
    .directive( 'emailintegrationescalationagentlog', agentLogComponent )
    .factory( 'emailEscalationAgentLogService', agentLogService.factory );
export default agentLog;
