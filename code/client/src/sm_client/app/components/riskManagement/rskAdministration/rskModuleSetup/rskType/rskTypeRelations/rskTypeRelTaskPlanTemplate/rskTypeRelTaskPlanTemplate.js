// LINT_TAG 9BA81BFCEC5597855EB374EE417E57F75617D2B5BFDBA94815434A505861160E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTypeRelTaskPlanTemplateComponent from './rskTypeRelTaskPlanTemplate.component';
import rskTypeRelTaskPlanTemplateService from './rskTypeRelTaskPlanTemplate.svc';
import caTaskPlanTemplateFindFormModule from '../../../../../../common/caTaskPlanTemplateFindForm/caTaskPlanTemplateFindForm';

let rskTypeRelTaskPlanTemplate = angular.module('rskTypeRelTaskPlanTemplate', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        caTaskPlanTemplateFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rsktype.rsktyperelations.rsktypereltaskplantemplate', {
                url: '/rsktypereltaskplantemplate',
                template: '<rsktypereltaskplantemplate></rsktypereltaskplantemplate>'
            });
    })
    .directive('rsktypereltaskplantemplate', rskTypeRelTaskPlanTemplateComponent)
    .factory('rskTypeRelTaskPlanTemplateService', rskTypeRelTaskPlanTemplateService.factory);

export default rskTypeRelTaskPlanTemplate;
