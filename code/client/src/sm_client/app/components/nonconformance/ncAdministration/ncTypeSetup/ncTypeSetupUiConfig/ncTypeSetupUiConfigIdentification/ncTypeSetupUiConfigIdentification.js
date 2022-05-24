// LINT_TAG 405DB7188FDF1938187535481A3C0A7F3A2B49A535454A655CB1598A76AD7872
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncIdentificationService from '../../../../ncIdentification/ncIdentification.svc';
import controller from '../../../../ncIdentification/ncIdentification.controller';
import template from '../../../../ncIdentification/ncIdentification.html-modified.js';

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