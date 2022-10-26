// LINT_TAG BBAC1FE5F46FBC0D1C3550B184D25E59D336AEDDDFFA608100E91947ED70D536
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
