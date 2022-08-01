// LINT_TAG 4D56DF4866774684B7FABA0421F064C86DDEF7086BC599B0E921A04D0B15B554
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chReportsComponent from './chReports.component.js';
import chReportsDomain from './chReports1.domain';
import chReportsService from './chReports.svc';

import chListing from './chListing/chListing';
import chPareto from './chPareto/chPareto';
import chToCaRelation from './chToCaRelation/chToCaRelation';
import chToNcRelation from './chToNcRelation/chToNcRelation';

import 'angular-ui-sortable';

let chReports = angular.module( 'app.chreports', [
    'ui.router',
    'ui.bootstrap',
    // chListing.name,
    // chPareto.name,
    // chToCaRelation.name,
    // chToNcRelation.name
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
