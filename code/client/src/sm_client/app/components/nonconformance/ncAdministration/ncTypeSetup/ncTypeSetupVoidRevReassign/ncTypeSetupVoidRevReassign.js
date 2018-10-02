// LINT_TAG B246C631DBECE44E3F511D7494B7AFBF03966BBBF567D2A6A2ACDA63F993EF36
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