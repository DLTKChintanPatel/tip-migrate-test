// LINT_TAG 8B447D884691B919774C9160B0278EC004511DB71029B52C6178E9BD0F22B6B3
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