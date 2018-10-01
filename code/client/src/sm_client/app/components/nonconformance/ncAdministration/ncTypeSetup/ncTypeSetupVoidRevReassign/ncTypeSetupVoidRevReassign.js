// LINT_TAG FA876EC739658EC5045E00F5A3E2A74304A4C2130AD49561FA2FFED01756F266
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupVoidRevReassignComponent from './ncTypeSetupVoidRevReassign.component';
import ncTypeSetupVoidRevReassignService from './ncTypeSetupVoidRevReassign.svc';

let nctypesetupvoidrevreassign = angular.module( 'nctypesetupvoidrevreassign', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupvoidrevreassign', {
                "url":      '/voidrevreassign',
                "template": '<nctypesetupvoidrevreassign></nctypesetupvoidrevreassign>'
            } );
    } )
    .directive( 'nctypesetupvoidrevreassign', ncTypeSetupVoidRevReassignComponent )
    .factory( 'ncTypeSetupVoidRevReassignService', ncTypeSetupVoidRevReassignService.factory );
export default nctypesetupvoidrevreassign;