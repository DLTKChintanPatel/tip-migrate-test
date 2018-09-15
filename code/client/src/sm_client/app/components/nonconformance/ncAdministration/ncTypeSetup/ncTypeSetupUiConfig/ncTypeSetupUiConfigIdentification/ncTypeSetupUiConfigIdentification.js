// LINT_TAG 5476AAACA91ED1AEF871C85AE8CDD335A66A9F39F5AD55A6B605B3D9FF45CAC1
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