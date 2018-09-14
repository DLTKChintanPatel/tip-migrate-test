// LINT_TAG FDBFBFFE01745FAB2622F30FA38647E7728A9A9CFD1EF44DE6F8D1B40B398F2B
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