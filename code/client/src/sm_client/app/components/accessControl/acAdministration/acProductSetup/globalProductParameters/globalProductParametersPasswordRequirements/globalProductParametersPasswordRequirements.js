// LINT_TAG 5570A16735D811C98452BE8CD05725083FE2F1167F1D3347E5AD1DAEB10663F8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import globalProductParametersPasswordRequirementsComponent from './globalProductParametersPasswordRequirements.component';
import globalProductParametersPasswordRequirementsService from './globalProductParametersPasswordRequirements.svc';

let globalProductParametersPasswordRequirements = angular.module( 'globalproductparameterspasswordrequirements', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.globalproductparameters.globalproductparameterspasswordrequirements', {
                //"abstract": true,
                "url":      '/globalproductparameterspasswordrequirements',
                "template": '<globalproductparameterspasswordrequirements></globalproductparameterspasswordrequirements>'
            } );
    } )
    .directive( 'globalproductparameterspasswordrequirements', globalProductParametersPasswordRequirementsComponent )
    .factory( 'globalProductParametersPasswordRequirementsService', globalProductParametersPasswordRequirementsService.factory );
export default globalProductParametersPasswordRequirements;