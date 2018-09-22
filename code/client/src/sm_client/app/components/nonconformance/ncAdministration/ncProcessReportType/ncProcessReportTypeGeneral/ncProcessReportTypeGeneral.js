// LINT_TAG CB90F1037624E6A32FE41CE6B53A4C7F26F958CACE717E613EAD5963D438CC3B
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