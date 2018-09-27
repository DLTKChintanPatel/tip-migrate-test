// LINT_TAG C31B8BB20709766A98B4652891A1245F88DC18E005D905E8964BCBEFFD729E30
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