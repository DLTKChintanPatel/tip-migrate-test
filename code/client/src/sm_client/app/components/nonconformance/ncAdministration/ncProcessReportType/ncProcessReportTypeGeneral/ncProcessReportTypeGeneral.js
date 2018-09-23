// LINT_TAG 1106C6A0D7E3BC9CC37120C0D504A10917034827FCAE9B2663CAC8E83F145B5D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncProcessReportTypeGeneralComponent from './ncProcessReportTypeGeneral.component';
import ncProcessReportTypeGeneralService from './ncProcessReportTypeGeneral.svc';

let ncprocessreporttypegeneral = angular.module( 'ncprocessreporttypegeneral', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncprocessreporttype.ncprocessreporttypegeneral', {
                //"abstract": true,
                "url":      '/ncprocessreporttypegeneral',
                "template": '<ncprocessreporttypegeneral></ncprocessreporttypegeneral>'
            } );
    } )
    .directive( 'ncprocessreporttypegeneral', ncProcessReportTypeGeneralComponent )
    .factory( 'ncProcessReportTypeGeneralService', ncProcessReportTypeGeneralService.factory );
export default ncprocessreporttypegeneral;