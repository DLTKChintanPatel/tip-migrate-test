// LINT_TAG 741FDBC1D5B55B6FB4CC2C03B7CCD3DCC2C153639CABAE7CE35F388B6C49E55B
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