// LINT_TAG 6E894C949DD8DFFEE0E1B3192721B410D2D5499B0B805411862AD104FDAD8813
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import agentLogComponent from './agentLog.component';
import agentLogService from './agentLog.svc';
let agentLog = angular.module('businessunitpodetailagentlog', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitpodetail.agentlog', {
                //"abstract": true,
                "url":      '/agentlog',
                "template": '<podetailagentlog></podetailagentlog>'
            } );
    } )
    .directive( 'podetailagentlog', agentLogComponent )
    .factory( 'poDetailAgentLogService', agentLogService.factory );
export default agentLog;
