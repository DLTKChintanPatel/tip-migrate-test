// LINT_TAG 6C445B7FF5EEBCB47E4815F47D81FD0A9867167BAB96BE23913319570253D440
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncDiscrepancyService from '../../../../ncDiscrepancy/ncDiscrepancy.svc';
import controller from '../../../../ncDiscrepancy/ncDiscrepancy.controller';
import template from '../../../../ncDiscrepancy/ncDiscrepancy.html-modified.js';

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