// LINT_TAG C1BAB51187E5647DF77983F70727A45F8EC0B411DCD1DAE466C4766D5AC58558
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncClosureService from '../../../../ncClosure/ncClosure.svc';
import controller from '../../../../ncClosure/ncClosure.controller';
import template from '../../../../ncClosure/ncClosure.html-modified.js';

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