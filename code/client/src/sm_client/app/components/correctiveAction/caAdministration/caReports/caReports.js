// LINT_TAG 42710A8FD1BAC02567B4FDADDE1B909B6BBC0E678C5DCE5B47836A5D68A37A0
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
import caReportsAging from './caReportsAging/caReportsAging';
import caReportsActionPending from './caReportsActionPending/caReportsActionPending';
import messageDialogboxService from '../../../../components/messageDialogBox/messageDialogBox';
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
    caresponsepending.name,
    caReportsAging.name,
    caReportsActionPending.name,
    messageDialogboxService.name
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
