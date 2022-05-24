// LINT_TAG B2DE2669A879DA5F75684C8D9332ED22F8B66D28854EB88FF81BF03E52B70738
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import dmEvaluationComponent from './dmEvaluation.component';
import dmEvaluationService from './dmEvaluation.svc';
import messageDialogBox from "../../../messageDialogBox/messageDialogBox";

let dmEvaluation = angular.module('dmevaluation', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmprocess.dmevaluation', {
                "abstract": true,
                "url":      '/dmevaluation',
                "template": '<dmevaluation></dmevaluation>'
            });
    })
    .directive('dmevaluation', dmEvaluationComponent)
    .factory('dmEvaluationService', dmEvaluationService.factory);

export default dmEvaluation;