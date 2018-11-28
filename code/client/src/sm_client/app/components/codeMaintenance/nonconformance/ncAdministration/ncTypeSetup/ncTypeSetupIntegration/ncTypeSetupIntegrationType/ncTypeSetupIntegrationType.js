// LINT_TAG C78F4F1C29A2E04B0AD5463579D241B8D12BCF8318EE810B74E790AD2681C49
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupIntegrationTypeComponent from './ncTypeSetupIntegrationType.component';
import ncTypeSetupIntegrationTypeService from './ncTypeSetupIntegrationType.svc';

let nctypesetupintegrationtype = angular.module( 'nctypesetupintegrationtype', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupintegration.type', {
                //"abstract": true,
                "url":      '/type',
                "template": '<nctypesetupintegrationtype></nctypesetupintegrationtype>'
            } );
    } )
    .directive( 'nctypesetupintegrationtype', ncTypeSetupIntegrationTypeComponent )
    .factory( 'ncTypeSetupIntegrationTypeService', ncTypeSetupIntegrationTypeService.factory );
export default nctypesetupintegrationtype;