// LINT_TAG 20EA2A4694C8DB28766C71AA9209E66617000E7F7B90193F5C857E6568900F0E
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