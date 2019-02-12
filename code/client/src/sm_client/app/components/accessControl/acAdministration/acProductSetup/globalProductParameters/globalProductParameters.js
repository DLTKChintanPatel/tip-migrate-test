// LINT_TAG C910B1380BA133B923C1B6139DD101AF164C5B519411EB87D08CCB782F3510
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

let globalProductParameters = angular.module( 'app.globalproductparameters', [
    'ui.router',
    'ui.bootstrap',  
    globalProductParametersActivation.name , 
    globalProductParametersCompanySetup.name,
    globalProductParametersPasswordRequirements.name,
    globalProductParametersComment.name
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