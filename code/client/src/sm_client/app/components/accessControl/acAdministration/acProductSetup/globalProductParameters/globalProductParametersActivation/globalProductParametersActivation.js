// LINT_TAG FCF29C22B37EA114E8754B075FBE313260BE77341959C609D8D256C9DDF92B95
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import globalProductParametersActivationComponent from './globalProductParametersActivation.component';
import globalProductParametersActivationService from './globalProductParametersActivation.svc';
import { loginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm';

let globalProductParametersActivation = angular.module( 'globalproductparametersactivation', [
    'ui.router',
    'ui.bootstrap',
    'loginidfindform'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.globalproductparameters.globalproductparametersactivation', {
                //"abstract": true,
                "url":      '/globalproductparametersactivation',
                "template": '<globalproductparametersactivation></globalproductparametersactivation>',
                params: {
                    accessType: null,
                },
            } );
    } )
    .directive( 'globalproductparametersactivation', globalProductParametersActivationComponent )
    .factory( 'globalProductParametersActivationService', globalProductParametersActivationService.factory );
export default globalProductParametersActivation;