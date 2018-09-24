// LINT_TAG BD528D8857A98F0D8909D4AF22358418AA771A0229D504F9FB1AF40CD9E908EC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncProcessReportTypeBodyComponent from './ncProcessReportTypeBody.component';
import ncProcessReportTypeBodyService from './ncProcessReportTypeBody.svc';

let ncprocessreporttypebody = angular.module( 'ncprocessreporttypebody', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncprocessreporttype.ncprocessreporttypebody', {
                //"abstract": true,
                "url":      '/ncprocessreporttypebody',
                "template": '<ncprocessreporttypebody></ncprocessreporttypebody>'
            } );
    } )
    .directive( 'ncprocessreporttypebody', ncProcessReportTypeBodyComponent )
    .factory( 'ncProcessReportTypeBodyService', ncProcessReportTypeBodyService.factory );
export default ncprocessreporttypebody;