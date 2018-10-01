// LINT_TAG B4D8CACFC31AC57F6D2B4F1387757EB857BAD5FA2FAA88E0DDCEFF90577A1C6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncReportsParetoComponent from './ncReportsPareto.component';
import ncReportsParetoService from './ncReportsPareto.svc';

let ncreportspareto = angular.module( 'ncreportspareto', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncreports.ncreportspareto', {
                //"abstract": true,
                "url":      '/ncreportspareto',
                "template": '<ncreportspareto></ncreportspareto>'
            } );
    } )
    .directive( 'ncreportspareto', ncReportsParetoComponent )
    .factory( 'ncReportsParetoService', ncReportsParetoService.factory );
export default ncreportspareto;