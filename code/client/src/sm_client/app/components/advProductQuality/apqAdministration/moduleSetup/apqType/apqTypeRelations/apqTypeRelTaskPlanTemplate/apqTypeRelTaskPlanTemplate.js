// LINT_TAG 52E20FB4604C33165398AA1139B539881987A66B2CF821C92B95DD0CA5F917A7
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import apqTypeRelTaskPlanTemplateComponent from './apqTypeRelTaskPlanTemplate.component';
import apqTypeRelTaskPlanTemplateService from './apqTypeRelTaskPlanTemplate.svc';
import taskPlanTemplateFindFormModule from '../../../../../../common/taskPlanTemplateFindForm/taskPlanTemplateFindForm';

let apqTypeRelTaskPlanTemplate = angular.module('apqTypeRelTaskPlanTemplate', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    taskPlanTemplateFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.apqtype.apqtyperelations.apqtypereltaskplantemplate', {
                "url":      '/apqtypereltaskplantemplate',
                "template": '<apqtypereltaskplantemplate></apqtypereltaskplantemplate>'
            });
    })
    .directive('apqtypereltaskplantemplate', apqTypeRelTaskPlanTemplateComponent)
    .factory('apqTypeRelTaskPlanTemplateService', apqTypeRelTaskPlanTemplateService.factory);

export default apqTypeRelTaskPlanTemplate;
