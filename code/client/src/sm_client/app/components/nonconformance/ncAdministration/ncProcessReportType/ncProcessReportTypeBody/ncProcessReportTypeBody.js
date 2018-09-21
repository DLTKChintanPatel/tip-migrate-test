// LINT_TAG 7E613E631713AAB5A31D062635B72FF89FB37131D60957647C8638C1BC78D902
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