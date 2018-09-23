// LINT_TAG 2C2E84B3D3833BDB6303CC8B9E52EF961212D460324C30263802F32E37E0535A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncProcessReportTypeListComponent from './ncProcessReportTypeList.component';
import ncProcessReportTypeListService from './ncProcessReportTypeList.svc';

let ncprocessreporttypelist = angular.module( 'ncprocessreporttypelist', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncprocessreporttype.ncprocessreporttypelist', {
                //"abstract": true,
                "url":      '/ncprocessreporttypelist',
                "template": '<ncprocessreporttypelist></ncprocessreporttypelist>'
            } );
    } )
    .directive( 'ncprocessreporttypelist', ncProcessReportTypeListComponent )
    .factory( 'ncProcessReportTypeListService', ncProcessReportTypeListService.factory );
export default ncprocessreporttypelist;