// LINT_TAG A4069B8854BA5005A27508870C52112DDFA80DDFEDF7743F89CD2815FDA65563
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupIntegrationModuleComponent from './ncTypeSetupIntegrationModule.component';
import ncTypeSetupIntegrationModuleService from './ncTypeSetupIntegrationModule.svc';

let nctypesetupintegrationmodule = angular.module( 'nctypesetupintegrationmodule', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupintegration.module', {
                //"abstract": true,
                "url":      '/module',
                "template": '<nctypesetupintegrationmodule></nctypesetupintegrationmodule>'
            } );
    } )
    .directive( 'nctypesetupintegrationmodule', ncTypeSetupIntegrationModuleComponent )
    .factory( 'ncTypeSetupIntegrationModuleService', ncTypeSetupIntegrationModuleService.factory );
export default nctypesetupintegrationmodule;