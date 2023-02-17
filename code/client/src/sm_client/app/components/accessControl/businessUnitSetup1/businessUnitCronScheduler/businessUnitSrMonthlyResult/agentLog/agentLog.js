// LINT_TAG 277BFA1481CBED9065779627E1EA9607F55C10052FA4393AB2FF81D9E28314B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import agentLogComponent from './agentLog.component';
import agentLogService from './agentLog.svc';
let agentLog = angular.module('businessunitsrmonthlyresultagentlog', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitsrmonthlyresult.agentlog', {
                //"abstract": true,
                "url":      '/agentlog',
                "template": '<srmonthlyresulagentlog></srmonthlyresulagentlog>'
            } );
    } )
    .directive( 'srmonthlyresulagentlog', agentLogComponent )
    .factory( 'srMonthlyResultAgentLogService', agentLogService.factory );
export default agentLog;
