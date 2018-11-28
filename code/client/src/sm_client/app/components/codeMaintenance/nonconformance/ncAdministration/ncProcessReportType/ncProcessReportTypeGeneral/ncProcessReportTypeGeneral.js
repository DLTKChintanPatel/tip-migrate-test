// LINT_TAG E53A14BB39BBEDA1484FE24D83D122440C8127C9184C519329BA2BA1C6E6D92D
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