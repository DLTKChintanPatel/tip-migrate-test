// LINT_TAG 5BC176CEDBB071DE4BA7C6CBDE7669FA82F0C524864962DCCD13058563C42109
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncClosureService from '../../../../ncClosure/ncClosure.svc';
import controller from '../../../../ncClosure/ncClosure.controller';
import template from '../../../../ncClosure/ncClosure.html!text';

let ncTypeSetupUiConfigClosureComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let nctypesetupuiconfigclosure = angular.module( 'nctypesetupuiconfigclosure', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupuiconfig.closure', {
                //"abstract": true,
                "url":      '/closure',
                "template": '<nctypesetupuiconfigclosure></nctypesetupuiconfigclosure>'
            } );
    } )
    .directive( 'nctypesetupuiconfigclosure', ncTypeSetupUiConfigClosureComponent )
    .factory( 'ncClosureService', ncClosureService.factory );
export default nctypesetupuiconfigclosure;