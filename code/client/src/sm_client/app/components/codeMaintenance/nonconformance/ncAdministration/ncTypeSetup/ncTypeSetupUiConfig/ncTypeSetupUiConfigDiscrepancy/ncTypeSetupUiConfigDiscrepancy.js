// LINT_TAG 6E81D25573F0AFBB1E1726321368399A1B34E4A38EF50BB9DDAB6A18B6673DC7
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