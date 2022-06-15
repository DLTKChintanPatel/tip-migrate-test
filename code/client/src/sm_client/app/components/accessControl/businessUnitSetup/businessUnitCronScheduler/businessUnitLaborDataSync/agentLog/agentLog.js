// LINT_TAG 7128EEE3136EE4710724710C637BFA7C8B6CAB13F52A647F54EADBEF61F97EC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import agentLogComponent from './agentLog.component';
import agentLogService from './agentLog.svc';
let agentLog = angular.module('businessunitlabordatasyncagentlog', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitlabordatasync.agentlog', {
                //"abstract": true,
                "url":      '/agentlog',
                "template": '<labordatasyncagentlog></labordatasyncagentlog>'
            } );
    } )
    .directive( 'labordatasyncagentlog', agentLogComponent )
    .factory( 'laborDataSyncAgentLogService', agentLogService.factory );
export default agentLog;
