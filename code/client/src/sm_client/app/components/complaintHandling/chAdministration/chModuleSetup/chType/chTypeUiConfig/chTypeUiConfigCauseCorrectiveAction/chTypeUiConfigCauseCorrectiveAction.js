// LINT_TAG 27746924731B1B43DFC7B37A4E7492944BA6277B2363924593DC78091B378D00
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chCauseCorrectiveActionService from '../../../../../chCauseCorrectiveAction/chCauseCorrectiveAction.svc';
import controller from '../../../../../chCauseCorrectiveAction/chCauseCorrectiveAction.controller';
import template from '../../../../../chCauseCorrectiveAction/chCauseCorrectiveAction.html-modified.js';

let chTypeUiConfigCauseCorrectiveActionComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let chTypeUiConfigCauseCorrectiveAction = angular.module( 'chTypeUiConfigCauseCorrectiveAction', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chtype.chtypeuiconfig.causecorrectiveaction', {
                "url":      '/causecorrectiveaction',
                "template": '<chtypeuiconfigcausecorrectiveaction></chtypeuiconfigcausecorrectiveaction>'
            } );
    } )
    .directive( 'chtypeuiconfigcausecorrectiveaction', chTypeUiConfigCauseCorrectiveActionComponent )
    .factory( 'chCauseCorrectiveActionService', chCauseCorrectiveActionService.factory );

export default chTypeUiConfigCauseCorrectiveAction;