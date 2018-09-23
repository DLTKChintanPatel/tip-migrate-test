// LINT_TAG 3375A3654A1BC7B34421BB0A73F59D6541D4C14186D8424E86F1561FB6E2B9E5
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