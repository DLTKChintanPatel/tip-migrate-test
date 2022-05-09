// LINT_TAG F3EABC82DC45F3F9B5B94E5D081164A7D343BA66D0E43A72AAF721EBF7BCDEDA
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import globalProductParametersComponent from './globalProductParameters.component.js';
import globalProductParametersDomain from './globalProductParameters.domain';
import globalProductParametersService from './globalProductParameters.svc';
import 'angular-ui-sortable';
import * as dx from 'devextreme/dist/js/dx.all';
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