// LINT_TAG FBF5E80B76D22AE916723CCC27C4D4E1704D44DF5D7D39EC3D9E9256BB029177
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