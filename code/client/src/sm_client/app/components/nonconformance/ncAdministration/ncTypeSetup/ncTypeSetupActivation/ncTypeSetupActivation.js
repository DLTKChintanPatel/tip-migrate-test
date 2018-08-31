'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupActivationComponent from './ncTypeSetupActivation.component';
import ncTypeSetupActivationGeneral from './ncTypeSetupActivationGeneral/ncTypeSetupActivationGeneral';

let nctypesetupactivation = angular.module( 'nctypesetupactivation', [
    'ui.router',
    'ui.bootstrap',
    ncTypeSetupActivationGeneral.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupactivation', {
                "abstract": true,
                "url":      '/nctypesetup/nctypesetupactivation',
                "template": '<nctypesetupactivation></nctypesetupactivation>'
            } );
    } )
    .directive( 'nctypesetupactivation', ncTypeSetupActivationComponent )
export default nctypesetupactivation;