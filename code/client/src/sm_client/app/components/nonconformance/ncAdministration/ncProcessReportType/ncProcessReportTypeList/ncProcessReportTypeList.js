// LINT_TAG DF0F2EDCD2ACE08EEDEA2BE4F350B6ADAA0E9E842D7DAD6DA41331465962C73F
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