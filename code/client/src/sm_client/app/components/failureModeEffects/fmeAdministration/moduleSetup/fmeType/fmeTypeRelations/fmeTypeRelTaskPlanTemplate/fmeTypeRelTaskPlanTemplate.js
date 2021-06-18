// LINT_TAG E73A47C8CBEAD0603B9E91CFA85C6741FF421B6F41C4243209561F5947F5E761
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import fmeTypeRelTaskPlanTemplateComponent from './fmeTypeRelTaskPlanTemplate.component';
import fmeTypeRelTaskPlanTemplateService from './fmeTypeRelTaskPlanTemplate.svc';
import taskPlanTemplateFindFormModule from '../../../../../../common/taskPlanTemplateFindForm/taskPlanTemplateFindForm';

let fmeTypeRelTaskPlanTemplate = angular.module('fmeTypeRelTaskPlanTemplate', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    taskPlanTemplateFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.fmetype.fmetyperelations.fmetypereltaskplantemplate', {
                "url":      '/fmetypereltaskplantemplate',
                "template": '<fmetypereltaskplantemplate></fmetypereltaskplantemplate>'
            });
    })
    .directive('fmetypereltaskplantemplate', fmeTypeRelTaskPlanTemplateComponent)
    .factory('fmeTypeRelTaskPlanTemplateService', fmeTypeRelTaskPlanTemplateService.factory);

export default fmeTypeRelTaskPlanTemplate;
