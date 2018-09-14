// LINT_TAG 532416142B41C1CD41115FBE3D0493030AF79ADB802DEA5D2C2AD8CA3E647075
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncDiscrepancyService from '../../../../ncDiscrepancy/ncDiscrepancy.svc';
import controller from '../../../../ncDiscrepancy/ncDiscrepancy.controller';
import template from '../../../../ncDiscrepancy/ncDiscrepancy.html!text';

let ncTypeSetupUiConfigDiscrepancyComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let nctypesetupuiconfigdiscrepancy = angular.module( 'nctypesetupuiconfigdiscrepancy', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupuiconfig.discrepancy', {
                //"abstract": true,
                "url":      '/discrepancy',
                "template": '<nctypesetupuiconfigdiscrepancy></nctypesetupuiconfigdiscrepancy>'
            } );
    } )
    .directive( 'nctypesetupuiconfigdiscrepancy', ncTypeSetupUiConfigDiscrepancyComponent )
    .factory( 'ncDiscrepancyService', ncDiscrepancyService.factory );
export default nctypesetupuiconfigdiscrepancy;