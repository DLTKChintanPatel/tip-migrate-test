// LINT_TAG 4D9E05B04E9C1487F69818A55E0D4E4F48821268841736BD75AEC3EF0E249D28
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
    chListing.name,
    chPareto.name,
    chToCaRelation.name,
    chToNcRelation.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chreports1', {
                "abstract": true,
                "url":      '/chreports1',
                "template": '<chreports></chreports>'
            } );
    } )
    .directive( 'chreports', chReportsComponent )
    .factory( 'chreportsdomain', chReportsDomain.factory )
    .factory( 'chreportsservice', chReportsService.factory );

export default chReports;
