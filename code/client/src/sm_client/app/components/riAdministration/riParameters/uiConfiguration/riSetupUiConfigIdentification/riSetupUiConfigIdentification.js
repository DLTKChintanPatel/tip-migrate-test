// LINT_TAG 38673A0E765D88E503D0AED5989029BCBA7F6D185FE47A3228729EAE55826BAD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import receivingInspectionIdentificationService from '../../../../receivingInspection/receivingInspectionIdentification/receivingInspectionIdentification.svc';
import controller from '../../../../receivingInspection/receivingInspectionIdentification/receivingInspectionIdentification.controller';
import template from '../../../../receivingInspection/receivingInspectionIdentification/receivingInspectionIdentification.html-modified.js';

let riSetupUiConfigIdentificationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let risetupuiconfigidentification = angular.module('risetupuiconfigidentification', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riparameters.uiconfiguration.identification', {
                "url":      '/identification',
                "template": '<risetupuiconfigidentification></risetupuiconfigidentification>'
            });
    })
    .directive('risetupuiconfigidentification', riSetupUiConfigIdentificationComponent)
    .factory('receivingInspectionIdentificationService', receivingInspectionIdentificationService.factory);
export default risetupuiconfigidentification;
