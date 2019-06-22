// LINT_TAG 68E2D4D6F6095A12D378247A0DB8D4960691EEADFF975551022C22538F95162B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import receivingInspectionIdentificationService from '../../../../receivingInspection/receivingInspectionIdentification/receivingInspectionIdentification.svc';
import controller from '../../../../receivingInspection/receivingInspectionIdentification/receivingInspectionIdentification.controller';
import template from '../../../../receivingInspection/receivingInspectionIdentification/receivingInspectionIdentification.html!text';

let riSetupUiConfigIdentificationComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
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
                "url": '/identification',
                "template": '<risetupuiconfigidentification></risetupuiconfigidentification>'
            });
    })
    .directive('risetupuiconfigidentification', riSetupUiConfigIdentificationComponent)
    .factory('receivingInspectionIdentificationService', receivingInspectionIdentificationService.factory);
export default risetupuiconfigidentification;
