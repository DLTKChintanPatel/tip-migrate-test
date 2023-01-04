// LINT_TAG 27746924731B1B43DFC7B37A4E7492944BA6277B2363924593DC78091B378D00
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import chEvaluationService from '../../../../../chEvaluation/chEvaluation.svc';
import controller from '../../../../../chEvaluation/chEvaluation.controller';
import template from '../../../../../chEvaluation/chEvaluation.html-modified.js';

let chTypeUiConfigEvaluationComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

let chTypeUiConfigEvaluation = angular.module( 'chTypeUiConfigEvaluation', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.chtype.chtypeuiconfig.evaluation', {
                "url":      '/evaluation',
                "template": '<chtypeuiconfigevaluation></chtypeuiconfigevaluation>'
            } );
    } )
    .directive( 'chtypeuiconfigevaluation', chTypeUiConfigEvaluationComponent )
    .factory( 'chEvaluationService', chEvaluationService.factory );

export default chTypeUiConfigEvaluation;