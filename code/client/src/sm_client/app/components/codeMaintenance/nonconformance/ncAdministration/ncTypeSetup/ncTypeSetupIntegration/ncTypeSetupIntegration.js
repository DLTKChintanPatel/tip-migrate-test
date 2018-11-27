// LINT_TAG DEA4615F79022B5FE5A5F4331D87016B99B6DD690CF2092AF7D81BF6F3586622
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