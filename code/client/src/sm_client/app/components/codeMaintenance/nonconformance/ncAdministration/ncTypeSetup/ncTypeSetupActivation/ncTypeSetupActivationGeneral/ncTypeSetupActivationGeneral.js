// LINT_TAG 278120771A98F167BD0A9D9E19801A93CE4C59E41132102519F1A55B5869D5A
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
                "template": '<nctypesetupactivationgeneral></nctypesetupactivationgeneral>',
                "params": {
                    "focus": null
                }
            } );
    } )
    .directive( 'nctypesetupactivationgeneral', ncTypeSetupActivationGeneralComponent )
    .factory( 'ncTypeSetupActivationGeneralService', ncTypeSetupActivationGeneralService.factory );
export default nctypesetupactivationgeneral;