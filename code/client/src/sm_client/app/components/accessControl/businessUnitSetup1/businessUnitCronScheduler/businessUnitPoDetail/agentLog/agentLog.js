// LINT_TAG CC238AF6BF8757C2B24288A1220579DE0406E3C8812589B36B885B4CF54C0D4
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
