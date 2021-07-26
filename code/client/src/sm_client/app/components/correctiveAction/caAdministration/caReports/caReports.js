// LINT_TAG 84F8F4ADBB0D8A2DF7717C48A74237EF2D5C5E83748872C99DCA81D71C14F83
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
