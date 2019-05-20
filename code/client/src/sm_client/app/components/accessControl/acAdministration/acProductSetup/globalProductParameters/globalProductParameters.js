// LINT_TAG A7811E9774194EB1A7B75C01A25F71FB6EB92060FE07FAD8EFD9594ECA2D6361
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import globalProductParametersComponent from './globalProductParameters.component.js';
import globalProductParametersDomain from './globalProductParameters.domain';
import globalProductParametersService from './globalProductParameters.svc';
import 'angular-ui-sortable';
import * as dx from 'DevExpress';
import globalProductParametersActivation from './globalProductParametersActivation/globalProductParametersActivation';
import globalProductParametersCompanySetup from './globalProductParametersCompanySetup/globalProductParametersCompanySetup';
import globalProductParametersPasswordRequirements from './globalProductParametersPasswordRequirements/globalProductParametersPasswordRequirements';
import globalProductParametersComment from './globalProductParametersComment/globalProductParametersComment';
import globalProductParametersHistory from './globalProductParametersHistory/globalProductParametersHistory';

let globalProductParameters = angular.module( 'app.globalproductparameters', [
    'ui.router',
    'ui.bootstrap',  
    globalProductParametersActivation.name, 
    globalProductParametersCompanySetup.name,
    globalProductParametersPasswordRequirements.name,
    globalProductParametersComment.name,
    globalProductParametersHistory.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.globalproductparameters', {
                "abstract": true,
                "url":      '/globalproductparameters',
                "template": '<globalproductparameters></globalproductparameters>'
            } );
    } )
    .directive( 'globalproductparameters', globalProductParametersComponent )
    .factory( 'globalproductparametersdomain', globalProductParametersDomain.factory )
    .factory( 'globalproductparametersservice', globalProductParametersService.factory );
export default globalProductParameters;