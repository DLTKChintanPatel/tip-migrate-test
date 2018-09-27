// LINT_TAG 9BB705A4B269010C60C4536DFB885DFA75BC341192B77538FCEC4A57136177C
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