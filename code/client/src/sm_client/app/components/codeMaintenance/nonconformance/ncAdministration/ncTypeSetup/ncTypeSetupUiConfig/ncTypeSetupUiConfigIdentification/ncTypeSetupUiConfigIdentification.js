// LINT_TAG AC70537D75E7AE22BBF495B63BE416D6BB27E79AEA7B4B789D50D03AEAF231B2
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