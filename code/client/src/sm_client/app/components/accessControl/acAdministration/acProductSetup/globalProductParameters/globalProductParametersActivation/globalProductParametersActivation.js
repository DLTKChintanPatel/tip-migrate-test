// LINT_TAG FD786C15343646EEAC59F347F1ECD24D052F5EBF067B4701E08CB0A324603083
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