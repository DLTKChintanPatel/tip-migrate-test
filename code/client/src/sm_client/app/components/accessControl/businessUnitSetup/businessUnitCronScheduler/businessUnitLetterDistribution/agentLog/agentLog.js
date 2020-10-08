// LINT_TAG BDF9000513738AB1BD1792C13B4EDC5C9C5808FD509EF478B431969CE3631C89
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import agentLogComponent from './agentLog.component';
import agentLogService from './agentLog.svc';
let agentLog = angular.module('businessunitletterdistributionagentlog', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitletterdistribution.agentlog', {
                "url":      '/agentlog',
                "template": '<businessunitletterdistributionagentlog></businessunitletterdistributionagentlog>'
            } );
    } )
    .directive( 'businessunitletterdistributionagentlog', agentLogComponent )
    .factory( 'letterDistributionAgentLogService', agentLogService.factory );
export default agentLog;
