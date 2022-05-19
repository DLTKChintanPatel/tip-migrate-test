// LINT_TAG E5DA0DD40210A83502FE1BAD05A9B2A8BC2DB7358C370A557B5D120AF1A7D278
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncDispositionService from '../../../../ncDisposition/ncDisposition.svc';
import controller from '../../../../ncDisposition/ncDisposition.controller';
import template from '../../../../ncDisposition/ncDisposition.html-modified.js';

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