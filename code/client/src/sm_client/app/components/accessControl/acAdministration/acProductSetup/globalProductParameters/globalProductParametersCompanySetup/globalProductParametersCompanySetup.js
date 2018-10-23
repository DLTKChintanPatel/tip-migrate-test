// LINT_TAG A86F781942B056BC3DAB02610DFA345126950B9D1F2C91D57B50E751E8DF308C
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