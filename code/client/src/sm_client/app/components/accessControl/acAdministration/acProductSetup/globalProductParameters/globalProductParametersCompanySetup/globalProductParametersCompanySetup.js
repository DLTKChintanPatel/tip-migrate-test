// LINT_TAG 384EA8D7AE5CE7F772414AF99FEB33F2A535028BB1EC02C768A88F47A085DBF8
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