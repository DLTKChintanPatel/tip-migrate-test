// LINT_TAG D23DBA2EFD28ED96F8B6DC9DD47C219C4F0E5F343E2C88F8AF55AC2F0169336D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import exportDataComponent from './exportData.component';
import exportDataService from './exportData.svc';
let exportdata = angular.module( 'exportdata', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.clonedata.exportdata', {
                "url":      '/exportdata',
                "template": '<exportdata></exportdata>'
            } );
    } )
    .directive( 'exportdata', exportDataComponent )
    .factory( 'exportDataService', exportDataService.factory );
export default exportdata;