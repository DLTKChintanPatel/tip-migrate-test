// LINT_TAG 45DF6028C24AE0CCC5EEEBC68728E27AAAC7698CA01BA0672846318D04D0C679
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