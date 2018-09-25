// LINT_TAG 53AB387CB2EDA07D9F3444653BE26716B9FEF031A5C5E4BF4BFBD3C4232C4FC3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncProcessReportTypeIntroductionComponent from './ncProcessReportTypeIntroduction.component';
import ncProcessReportTypeIntroductionService from './ncProcessReportTypeIntroduction.svc';

let ncprocessreporttypeintroduction = angular.module( 'ncprocessreporttypeintroduction', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.ncprocessreporttype.ncprocessreporttypeintroduction', {
                //"abstract": true,
                "url":      '/ncprocessreporttypeintroduction',
                "template": '<ncprocessreporttypeintroduction></ncprocessreporttypeintroduction>'
            } );
    } )
    .directive( 'ncprocessreporttypeintroduction', ncProcessReportTypeIntroductionComponent )
    .factory( 'ncProcessReportTypeIntroductionService', ncProcessReportTypeIntroductionService.factory );
export default ncprocessreporttypeintroduction;