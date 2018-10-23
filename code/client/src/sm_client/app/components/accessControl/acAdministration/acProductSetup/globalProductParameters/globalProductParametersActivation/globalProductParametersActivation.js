// LINT_TAG 93E5DF2BC2C3F64CD9F31CE765FC6DB668789BF75DFB2E78CEB3E71F94AF3F3B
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