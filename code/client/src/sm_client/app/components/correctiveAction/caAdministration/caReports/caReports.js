// LINT_TAG 2AD9ACD250F39AE8E6EC0D73B6A45A556AF6DB3CD34915C4F3446114D2B862D4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caReportsComponent from './caReports.component.js';
import caReportsDomain from './caReports.domain';
import caReportsService from './caReports.svc';
import caReportsPareto from './caReportsPareto/caReportsPareto';
import caReportsHistory from './caReportsHistory/caReportsHistory';
import caReportsListing from './caReportsListing/caReportsListing';
import caReportsLateLetter from './caReportsLateLetter/caReportsLateLetter';
import caReportsToAmRelation from './caReportsToAmRelation/caReportsToAmRelation';
import caReportsToChRelation from './caReportsToChRelation/caReportsToChRelation';
import caReportsToNcRelation from './caReportsToNcRelation/caReportsToNcRelation';
import caresponsepending from './caReportsCaResponsePending/caResponsePending';
import 'angular-ui-sortable';

let caReports = angular.module( 'app.careports', [
    'ui.router',
    'ui.bootstrap',
    caReportsPareto.name,
    caReportsHistory.name,
    caReportsListing.name,
    caReportsLateLetter.name,
    caReportsToAmRelation.name,
    caReportsToChRelation.name,
    caReportsToNcRelation.name,
    caresponsepending.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.careports', {
                "abstract": true,
                "url":      '/careports',
                "template": '<careports></careports>'
            } );
    } )
    .directive( 'careports', caReportsComponent )
    .factory( 'careportsdomain', caReportsDomain.factory )
    .factory( 'careportsservice', caReportsService.factory );
export default caReports;
