// LINT_TAG FB77D31D88D8D0D29D279EF846E5C903ABE2A38B9D1BA993C47DC0DBCB9E44D8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import globalProductParametersComponent from './globalProductParameters.component.js';
import globalProductParametersDomain from './globalProductParameters.domain';
import globalProductParametersService from './globalProductParameters.svc';
import 'angular-ui-sortable';
import globalProductParametersActivation from './globalProductParametersActivation/globalProductParametersActivation';
import globalProductParametersCompanySetup from './globalProductParametersCompanySetup/globalProductParametersCompanySetup';
import globalProductParametersPasswordRequirements from './globalProductParametersPasswordRequirements/globalProductParametersPasswordRequirements';

let globalProductParameters = angular.module( 'app.globalproductparameters', [
    'ui.router',
    'ui.bootstrap',  
    globalProductParametersActivation.name , 
    globalProductParametersCompanySetup.name,
    globalProductParametersPasswordRequirements.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.globalproductparameters', {
                "abstract": true,
                "url":      '/globalproductparameters',
                params: {
                    accessType: null,
                },
                "template": '<globalproductparameters></globalproductparameters>'
            } );
    } )
    .directive( 'globalproductparameters', globalProductParametersComponent )
    .factory( 'globalproductparametersdomain', globalProductParametersDomain.factory )
    .factory( 'globalproductparametersservice', globalProductParametersService.factory );
export default globalProductParameters;