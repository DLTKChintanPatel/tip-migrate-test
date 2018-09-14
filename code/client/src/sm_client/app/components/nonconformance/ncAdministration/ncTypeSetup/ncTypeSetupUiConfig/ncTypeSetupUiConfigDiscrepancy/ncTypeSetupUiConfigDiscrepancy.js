// LINT_TAG 25339DBC74EAF37A25A44A4A43613A3CE0A20044AC6500559E94791ABAA0B9AB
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