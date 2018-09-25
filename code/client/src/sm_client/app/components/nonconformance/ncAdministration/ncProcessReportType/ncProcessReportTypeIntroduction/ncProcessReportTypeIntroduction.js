// LINT_TAG 579ADFD8EFFFA8CD5051B6B270A9690276AA6631D18862FB9DB5E4FC91575FC1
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