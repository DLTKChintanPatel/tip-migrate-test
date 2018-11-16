// LINT_TAG 31F0C92A42C33E502A9EA1C94D32B1A0362028184D957EC56E10457F5BC946AB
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
