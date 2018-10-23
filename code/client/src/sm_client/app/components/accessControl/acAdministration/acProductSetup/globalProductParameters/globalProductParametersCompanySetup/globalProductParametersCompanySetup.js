// LINT_TAG 44468FC72543CCEC233DE68778C36A6C7E9B8E764AA7CB2A4C64DF2D7428E463
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import globalProductParametersCompanySetupComponent from './globalProductParametersCompanySetup.component';
import globalProductParametersCompanySetupService from './globalProductParametersCompanySetup.svc';

let globalProductParametersCompanySetup = angular.module( 'globalproductparameterscompanysetup', [
    'ui.router',
    'ui.bootstrap',
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.globalproductparameters.globalproductparameterscompanysetup', {
                //"abstract": true,
                "url":      '/globalproductparameterscompanysetup',
                "template": '<globalproductparameterscompanysetup></globalproductparameterscompanysetup>'
            } );
    } )
    .directive( 'globalproductparameterscompanysetup', globalProductParametersCompanySetupComponent )
    .factory( 'globalProductParametersCompanySetupService', globalProductParametersCompanySetupService.factory );
export default globalProductParametersCompanySetup;