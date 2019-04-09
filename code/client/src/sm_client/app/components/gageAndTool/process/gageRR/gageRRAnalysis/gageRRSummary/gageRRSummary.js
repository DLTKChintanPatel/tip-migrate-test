// LINT_TAG 14FE689141B38363918FF5FA5996FE3065272C19955727FE02D5958407B3D213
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