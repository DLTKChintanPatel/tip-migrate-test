// LINT_TAG 99874A73B0B954C40144FCB5FD530D1AFE3D9E2DB7A57EE2BCB01AB3AC56EF64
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