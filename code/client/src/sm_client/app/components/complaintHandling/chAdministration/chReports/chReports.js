// LINT_TAG B8578DBEF5A3262A5552C1B616A96807D0F77E2EDD3496398481518410E1ED88
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chReportsComponent from './chReports.component.js';
import chReportsDomain from './chReports.domain';
import chReportsService from './chReports.svc';

import chLetter from './chLetter/chLetter';
import chListing from './chListing/chListing';
import chPareto from './chPareto/chPareto';
import chToCaRelation from './chToCaRelation/chToCaRelation';
import chToNcRelation from './chToNcRelation/chToNcRelation';

import 'angular-ui-sortable';

let chReports = angular.module( 'app.chreports', [
    'ui.router',
    'ui.bootstrap',
    chLetter.name,
    chListing.name,
    chPareto.name,
    chToCaRelation.name,
    chToNcRelation.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chreports', {
                "abstract": true,
                "url":      '/chreports',
                "template": '<chreports></chreports>'
            } );
    } )
    .directive( 'chreports', chReportsComponent )
    .factory( 'chreportsdomain', chReportsDomain.factory )
    .factory( 'chreportsservice', chReportsService.factory );

export default chReports;
