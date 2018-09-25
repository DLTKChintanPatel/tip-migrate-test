// LINT_TAG 46EEF3DEF2885DE869FAE875E9A60387326A4F7FD98F8B07CFD2A20882F2B6F2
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