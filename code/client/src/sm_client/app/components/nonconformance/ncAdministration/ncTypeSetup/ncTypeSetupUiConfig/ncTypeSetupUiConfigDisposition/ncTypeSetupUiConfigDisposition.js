// LINT_TAG AC6C3A5C25CAFB52E29BE9347C000E456EF86CFC82A2CD49098CC9F449C01F1C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncDispositionService from '../../../../ncDisposition/ncDisposition.svc';
import controller from '../../../../ncDisposition/ncDisposition.controller';
import template from '../../../../ncDisposition/ncDisposition.html!text';

let ncTypeSetupUiConfigDispositionComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let nctypesetupuiconfigdisposition = angular.module( 'nctypesetupuiconfigdisposition', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupuiconfig.disposition', {
                //"abstract": true,
                "url":      '/disposition',
                "template": '<nctypesetupuiconfigdisposition></nctypesetupuiconfigdisposition>'
            } );
    } )
    .directive( 'nctypesetupuiconfigdisposition', ncTypeSetupUiConfigDispositionComponent )
    .factory( 'ncDispositionService', ncDispositionService.factory );
export default nctypesetupuiconfigdisposition;