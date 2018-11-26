'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupIntegrationComponent from './ncTypeSetupIntegration.component';
import ncTypeSetupIntegrationModule from './ncTypeSetupIntegrationModule/ncTypeSetupIntegrationModule';
import ncTypeSetupIntegrationType from './ncTypeSetupIntegrationType/ncTypeSetupIntegrationType';

let nctypesetupintegration = angular.module( 'nctypesetupintegration', [
    'ui.router',
    'ui.bootstrap',
    ncTypeSetupIntegrationModule.name,
    ncTypeSetupIntegrationType.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupintegration', {
                "abstract": true,
                "url":      '/nctypesetup/nctypesetupintegration',
                "template": '<nctypesetupintegration></nctypesetupintegration>'
            } );
    } )
    .directive( 'nctypesetupintegration', ncTypeSetupIntegrationComponent )
export default nctypesetupintegration;