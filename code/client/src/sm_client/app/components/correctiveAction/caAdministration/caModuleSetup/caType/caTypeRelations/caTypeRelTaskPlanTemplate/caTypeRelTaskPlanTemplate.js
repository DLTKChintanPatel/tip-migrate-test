// LINT_TAG C7487DE4A9305BACFA1B7841C6A07D32F864A98D3DE353B4362F49590AC10F0E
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
