// LINT_TAG 7C0A2676984BA7D6C166BCCA68A471FC7E44FBB7354D6566937A8C8A12137F6B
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