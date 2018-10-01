// LINT_TAG 809A7920A78E0651AF60572A39F1206C5AD61B0555FB9800F1DDB5F45BD20DFB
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