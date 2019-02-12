// LINT_TAG F8A9E05203BECF3AFF08A938174AF0DB2B89A10D13BD6D5647AC3CC3D54CD8CF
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