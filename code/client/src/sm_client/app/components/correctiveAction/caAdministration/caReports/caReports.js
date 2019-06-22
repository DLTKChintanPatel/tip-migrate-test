// LINT_TAG FF9A1F64F1754837D3F646C8BFA8A4EFCEBB2D6F2320373CDDF575CF67335883
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import caReportsComponent from './caReports.component.js';
import caReportsDomain from './caReports.domain';
import caReportsService from './caReports.svc';
import caReportsPareto from './caReportsPareto/caReportsPareto'
import caReportsLateLetter from './caReportsLateLetter/caReportsLateLetter'
import 'angular-ui-sortable';

let caReports = angular.module( 'app.careports', [
    'ui.router',
    'ui.bootstrap',  
    caReportsPareto.name,
    caReportsLateLetter.name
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
