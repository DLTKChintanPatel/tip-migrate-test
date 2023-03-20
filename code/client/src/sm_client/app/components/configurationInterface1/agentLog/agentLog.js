// LINT_TAG B65F938807ECB1F4CFD3B024573785D07F5D910E5821FCC8163391D7B56EF843
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import agentLogComponent from './agentLog.component';
import agentLogService from './agentLog.svc';
let agentLog = angular.module( 'agentlog', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.configurationinterface.agentlog', {
                //"abstract": true,
                "url":      '/agentlog',
                "template": '<agentlog></agentlog>'
            } );
    } )
    .directive( 'agentlog', agentLogComponent )
    .factory( 'agentLogService', agentLogService.factory );
export default agentLog;
