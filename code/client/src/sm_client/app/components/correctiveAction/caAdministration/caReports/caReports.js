// LINT_TAG 5325917C96D76124C25556C670FC112662BF26C0758563C92C8E8150E4017C20
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caReportsComponent from './caReports.component.js';
import caReportsDomain from './caReports.domain';
import caReportsService from './caReports.svc';
import caReportsPareto from './caReportsPareto/caReportsPareto';
import caReportsLateLetter from './caReportsLateLetter/caReportsLateLetter';
import caReportsToAmRelation from './caReportsToAmRelation/caReportsToAmRelation';
import caReportsToChRelation from './caReportsToChRelation/caReportsToChRelation';
import 'angular-ui-sortable';

let caReports = angular.module( 'app.careports', [
    'ui.router',
    'ui.bootstrap',
    caReportsPareto.name,
    caReportsLateLetter.name,
    caReportsToAmRelation.name,
    caReportsToChRelation.name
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
