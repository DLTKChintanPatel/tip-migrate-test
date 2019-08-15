// LINT_TAG E1D30924F8DE7A309E03034196CC7D065C3444E559F2CC5958748D89A78FE302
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
