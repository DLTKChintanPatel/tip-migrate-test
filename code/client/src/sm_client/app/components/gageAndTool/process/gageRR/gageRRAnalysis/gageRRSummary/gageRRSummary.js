// LINT_TAG DCB3F024CE57098902AB24071A3B4397AFCAA8D65C063CB028A723E09328CF38
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gageRRSummaryComponent from './gageRRSummary.component';
import gageRRSummaryService from './gageRRSummary.svc';
import 'angular-ui-sortable';

let gageRRSummary = angular.module( 'gageRRSummary', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.gagerr.gagerranalysis.gagerrsummary', {
                "abstract": false,
                "url":      '/gagerrsummary',
                "template": '<gagerrsummary></gagerrsummary>'
            } );
    } )
    .directive( 'gagerrsummary', gageRRSummaryComponent )
    .factory( 'gageRRSummaryService', gageRRSummaryService.factory );
export default gageRRSummary;