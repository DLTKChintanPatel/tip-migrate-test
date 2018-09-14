// LINT_TAG 756F6237C2B29D2876F4381886FB357CDF2855C13A03C9800B8AE598D2C71866
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncIdentificationService from '../../../../ncIdentification/ncIdentification.svc';
import controller from '../../../../ncIdentification/ncIdentification.controller';
import template from '../../../../ncIdentification/ncIdentification.html!text';

let ncTypeSetupUiConfigIdentificationComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let nctypesetupuiconfigidentification = angular.module( 'nctypesetupuiconfigidentification', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupuiconfig.identification', {
                //"abstract": true,
                "url":      '/identification',
                "template": '<nctypesetupuiconfigidentification></nctypesetupuiconfigidentification>'
            } );
    } )
    .directive( 'nctypesetupuiconfigidentification', ncTypeSetupUiConfigIdentificationComponent )
    .factory( 'ncIdentificationService', ncIdentificationService.factory );
export default nctypesetupuiconfigidentification;