// LINT_TAG 3FC49CFAB101975ED8F98E4D2D631AA944793F06D17D5DD857EEE0884CCF6642
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import agentLogComponent from './agentLog.component';
import agentLogService from './agentLog.svc';
let agentLog = angular.module('businessunitautosamplingagentlog', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling.agentlog', {
                //"abstract": true,
                "url":      '/agentlog',
                "template": '<autosamplingagentlog></autosamplingagentlog>'
            } );
    } )
    .directive( 'autosamplingagentlog', agentLogComponent )
    .factory( 'autoSamplingAgentLogService', agentLogService.factory );
export default agentLog;
