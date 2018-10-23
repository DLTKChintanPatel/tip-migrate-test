// LINT_TAG 69C6C1C8CD993CDAAFCD5DBA435FF3A90FE114175D512818799BA19B9A7ACE8F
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