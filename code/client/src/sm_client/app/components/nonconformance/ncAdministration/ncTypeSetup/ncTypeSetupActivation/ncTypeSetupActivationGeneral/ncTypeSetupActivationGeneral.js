// LINT_TAG D501B3715281BDE774ABF204DB09B4BC260DEE7C6D49A6BA434B854594B43B99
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