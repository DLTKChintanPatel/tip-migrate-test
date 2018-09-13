'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupActivationAutoAssignComponent from './ncTypeSetupActivationAutoAssign.component';
import ncTypeSetupActivationAutoAssignService from './ncTypeSetupActivationAutoAssign.svc';

let nctypesetupactivationautoassign = angular.module( 'nctypesetupactivationautoassign', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupactivation.autoassign', {
                //"abstract": true,
                "url":      '/autoassign',
                "template": '<nctypesetupactivationautoassign></nctypesetupactivationautoassign>'
            } );
    } )
    .directive( 'nctypesetupactivationautoassign', ncTypeSetupActivationAutoAssignComponent )
    .factory( 'ncTypeSetupActivationAutoAssignService', ncTypeSetupActivationAutoAssignService.factory );
export default nctypesetupactivationautoassign;