// LINT_TAG 2C9027D1D4594F5B168C3BFA781278D9D84E30E8C30E9CFECABBB075E164C64
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import caTypeRelTaskPlanTemplateComponent from './caTypeRelTaskPlanTemplate.component';
import caTypeRelTaskPlanTemplateService from './caTypeRelTaskPlanTemplate.svc';
import caTaskPlanTemplateFindFormModule from '../../../../../../common/caTaskPlanTemplateFindForm/caTaskPlanTemplateFindForm';

let caTypeRelTaskPlanTemplate = angular.module('caTypeRelTaskPlanTemplate', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
        caTaskPlanTemplateFindFormModule.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.catype.catyperelations.catypereltaskplantemplate', {
                url: '/catypereltaskplantemplate',
                template: '<catypereltaskplantemplate></catypereltaskplantemplate>'
            });
    })
    .directive('catypereltaskplantemplate', caTypeRelTaskPlanTemplateComponent)
    .factory('caTypeRelTaskPlanTemplateService', caTypeRelTaskPlanTemplateService.factory);

export default caTypeRelTaskPlanTemplate;
