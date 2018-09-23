// LINT_TAG B9B8FDF0BE09DCFD858162989AB8252276F32801AA9FE0932AD399E59731FB6A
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