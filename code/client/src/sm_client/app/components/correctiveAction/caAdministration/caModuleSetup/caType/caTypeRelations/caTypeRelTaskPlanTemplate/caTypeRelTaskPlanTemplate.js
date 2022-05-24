// LINT_TAG 9BA81BFCEC5597855EB374EE417E57F75617D2B5BFDBA94815434A505861160E
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
