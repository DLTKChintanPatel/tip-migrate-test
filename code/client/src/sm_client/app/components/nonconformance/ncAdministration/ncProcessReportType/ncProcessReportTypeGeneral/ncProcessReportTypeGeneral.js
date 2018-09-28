// LINT_TAG 9A17139A5A9B3CB556E74F781EC47658481E12E3D2D898586159DA48387407E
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