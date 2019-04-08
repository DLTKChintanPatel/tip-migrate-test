// LINT_TAG 9E8059BA1EAEA77631D1EFD062CEC09CA7B933E219FAA382650694AA223ACD05
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import gageRRSummaryComponent from './gageRRSummary.component.js';
import gageRRSummaryService from './gageRRSummary.svc.js';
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
    .factory( 'gagerrsummaryservice', gageRRSummaryService.factory );
export default gageRRSummary;