// LINT_TAG 8B40634881721D18ED1BC6D02AFC7908B5C62A383B953F66750A97BD63760395
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncCauseCorrectiveActionService from '../../../../ncCauseCorrectiveAction/ncCauseCorrectiveAction.svc';
import controller from '../../../../ncCauseCorrectiveAction/ncCauseCorrectiveAction.controller';
import template from '../../../../ncCauseCorrectiveAction/ncCauseCorrectiveAction.html-modified.js';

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