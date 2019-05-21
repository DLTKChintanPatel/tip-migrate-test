// LINT_TAG 45EC96097CB2D53DD555486AD888184DA4A37B9BDA0DF56396AED48EBF68562D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as dx from 'DevExpress';
import globalProductParametersHistoryComponent from './globalProductParametersHistory.component';
import globalProductParametersHistoryService from './globalProductParametersHistory.svc';

let globalProductParametersHistory = angular.module( 'globalproductparametershistory', [
    'ui.router', 'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.accesscontrol.globalproductparameters.globalproductparametershistory', {
                //"abstract": true,
                "url":      '/globalproductparametershistory',
                "template": '<globalproductparametershistory></globalproductparametershistory>',
                "params":   {
                    "accessType": null,
                },
            } );
    } )
    .directive( 'globalproductparametershistory', globalProductParametersHistoryComponent )
    .factory( 'globalProductParametersHistoryService', globalProductParametersHistoryService.factory );
export default globalProductParametersHistory;