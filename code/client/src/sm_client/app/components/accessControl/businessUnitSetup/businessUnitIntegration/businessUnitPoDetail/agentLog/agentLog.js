// LINT_TAG 31410FA75426BE3838AF90191179F84B769BD13E6B1B68BF10567772388850D2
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
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitpodetail.agentlog', {
                //"abstract": true,
                "url":      '/agentlog',
                "template": '<podetailagentlog></podetailagentlog>'
            } );
    } )
    .directive( 'podetailagentlog', agentLogComponent )
    .factory( 'poDetailAgentLogService', agentLogService.factory );
export default agentLog;
