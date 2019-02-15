// LINT_TAG 25108F580EE39754DF46BF09364030BA2CE5E1735C2A2865859DCFF2C3E77540
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import importDataComponent from './importData.component';
import importDataService from './importData.svc';
let importdata = angular.module( 'importdata', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.clonedata.importdata', {
                "url":      '/importdata',
                "template": '<importdata></importdata>'
            } );
    } )
    .directive( 'importdata', importDataComponent )
    .factory( 'importDataService', importDataService.factory );
export default importdata;