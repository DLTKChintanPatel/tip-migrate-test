// LINT_TAG 405CDC1C085E9DCE84ACD4B4DC63881469DF0DDB93343B5E02BB4AD36853F74B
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