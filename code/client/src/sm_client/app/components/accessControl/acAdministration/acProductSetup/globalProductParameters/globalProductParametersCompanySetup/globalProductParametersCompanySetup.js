// LINT_TAG 1D2DA1A827581155431B780CDC6C2BD9C95304DF42EDC71E12BBAA281A828955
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