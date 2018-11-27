// LINT_TAG 1B0BFB8F6063632FE9E4E7C4E87C057450E7FB887B43E8F516B829C91C1F402A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupValidationComponent from './ncTypeSetupValidation.component';
import ncTypeSetupValidationService from './ncTypeSetupValidation.svc';

let nctypesetupvalidation = angular.module( 'nctypesetupvalidation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupvalidation', {
                //"abstract": true,
                "url":      '/validation',
                "template": '<nctypesetupvalidation></nctypesetupvalidation>'
            } );
    } )
    .directive( 'nctypesetupvalidation', ncTypeSetupValidationComponent )
    .factory( 'ncTypeSetupValidationService', ncTypeSetupValidationService.factory );
export default nctypesetupvalidation;