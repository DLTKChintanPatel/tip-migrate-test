// LINT_TAG 9934A42398357A9E2378ACEAF851E46A15D129B05BB44BE82D03F98AACFA9EFD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import globalProductParametersActivationComponent from './globalProductParametersActivation.component';
import globalProductParametersActivationService from './globalProductParametersActivation.svc';

let globalProductParametersActivation = angular.module( 'globalproductparametersactivation', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.globalproductparameters.globalproductparametersactivation', {
                //"abstract": true,
                "url":      '/globalproductparametersactivation',
                "template": '<globalproductparametersactivation></globalproductparametersactivation>'
            } );
    } )
    .directive( 'globalproductparametersactivation', globalProductParametersActivationComponent )
    .factory( 'globalProductParametersActivationService', globalProductParametersActivationService.factory );
export default globalProductParametersActivation;