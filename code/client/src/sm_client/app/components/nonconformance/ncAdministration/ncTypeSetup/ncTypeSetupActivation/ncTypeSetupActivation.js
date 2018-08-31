'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupActivationComponent from './ncTypeSetupActivation.component';
import ncTypeSetupActivationService from './ncTypeSetupActivation.svc';

let nctypesetupactivation = angular.module( 'nctypesetupactivation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupactivation', {
                //"abstract": true,
                "url":      '/nctypesetup/nctypesetupactivation',
                "template": '<nctypesetupactivation></nctypesetupactivation>'
            } );
    } )
    .directive( 'nctypesetupactivation', ncTypeSetupActivationComponent )
    .factory( 'ncTypeSetupActivationService', ncTypeSetupActivationService.factory );
export default nctypesetupactivation;