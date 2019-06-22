// LINT_TAG FE2DAE74555C38263E5795C60854501502E4309AE20E658A513D5F95F6E3E7DD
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