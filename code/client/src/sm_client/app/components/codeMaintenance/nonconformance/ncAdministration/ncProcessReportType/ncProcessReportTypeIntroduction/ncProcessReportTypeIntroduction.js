// LINT_TAG 41A87BDFFD00A62323D78A259C534B49ADD02E82F769D166A65176A00C848010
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