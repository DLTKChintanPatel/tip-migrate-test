// LINT_TAG 7670317B9A523E71CB7AB9FA12DC1E4A4BC7130FB12497BB8343A5BB322B0A2A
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
                "template": '<nctypesetupintegrationmodule></nctypesetupintegrationmodule>',
                "params":   {
                    "focusId": null
                }
            } );
    } )
    .directive( 'nctypesetupintegrationmodule', ncTypeSetupIntegrationModuleComponent )
    .factory( 'ncTypeSetupIntegrationModuleService', ncTypeSetupIntegrationModuleService.factory );
export default nctypesetupintegrationmodule;