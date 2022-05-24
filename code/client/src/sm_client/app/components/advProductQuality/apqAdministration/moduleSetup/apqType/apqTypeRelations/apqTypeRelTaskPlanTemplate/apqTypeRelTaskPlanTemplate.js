// LINT_TAG C2BAC6C27AA447E7377AF5D0A4375F29E80F1A76BCBD7DAD1261AA1F1E8C4F67
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
