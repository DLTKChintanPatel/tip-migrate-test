// LINT_TAG 6264609AC000ED42942DFD68C49481589F4317B30896FEEE8D28256B3D1E917A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncCauseCorrectiveActionService from '../../../../ncCauseCorrectiveAction/ncCauseCorrectiveAction.svc';
import controller from '../../../../ncCauseCorrectiveAction/ncCauseCorrectiveAction.controller';
import template from '../../../../ncCauseCorrectiveAction/ncCauseCorrectiveAction.html!text';

let ncTypeSetupUiConfigCauseCorrectiveActionComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let nctypesetupuiconfigcausecorrectiveaction = angular.module( 'nctypesetupuiconfigcausecorrectiveaction', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetupuiconfig.causecorrectiveaction', {
                //"abstract": true,
                "url":      '/causecorrectiveaction',
                "template": '<nctypesetupuiconfigcausecorrectiveaction></nctypesetupuiconfigcausecorrectiveaction>'
            } );
    } )
    .directive( 'nctypesetupuiconfigcausecorrectiveaction', ncTypeSetupUiConfigCauseCorrectiveActionComponent )
    .factory( 'ncCauseCorrectiveActionService', ncCauseCorrectiveActionService.factory );
export default nctypesetupuiconfigcausecorrectiveaction;