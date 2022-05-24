// LINT_TAG CE55FD3D18E7A4ADC021DAE0E011B98C5202DE4FD86A8DFD63E02CA4E6A2EB19
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as dx from 'devextreme/dist/js/dx.all';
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