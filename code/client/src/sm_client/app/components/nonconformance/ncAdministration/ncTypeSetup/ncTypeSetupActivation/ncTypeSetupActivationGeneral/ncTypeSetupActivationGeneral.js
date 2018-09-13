'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupActivationGeneralComponent from './ncTypeSetupActivationGeneral.component';
import ncTypeSetupActivationGeneralService from './ncTypeSetupActivationGeneral.svc';

let nctypesetupactivationgeneral = angular.module( 'nctypesetupactivationgeneral', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupactivation.general', {
                //"abstract": true,
                "url":      '/general',
                "template": '<nctypesetupactivationgeneral></nctypesetupactivationgeneral>'
            } );
    } )
    .directive( 'nctypesetupactivationgeneral', ncTypeSetupActivationGeneralComponent )
    .factory( 'ncTypeSetupActivationGeneralService', ncTypeSetupActivationGeneralService.factory );
export default nctypesetupactivationgeneral;