// LINT_TAG C2BAC6C27AA447E7377AF5D0A4375F29E80F1A76BCBD7DAD1261AA1F1E8C4F67
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import cmTypeRelTaskPlanTemplateComponent from './cmTypeRelTaskPlanTemplate.component';
import cmTypeRelTaskPlanTemplateService from './cmTypeRelTaskPlanTemplate.svc';
import taskPlanTemplateFindFormModule from '../../../../../../common/taskPlanTemplateFindForm/taskPlanTemplateFindForm';

let cmTypeRelTaskPlanTemplate = angular.module('cmTypeRelTaskPlanTemplate', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    taskPlanTemplateFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.cmtype.cmtyperelations.cmtypereltaskplantemplate', {
                "url":      '/cmtypereltaskplantemplate',
                "template": '<cmtypereltaskplantemplate></cmtypereltaskplantemplate>'
            });
    })
    .directive('cmtypereltaskplantemplate', cmTypeRelTaskPlanTemplateComponent)
    .factory('cmTypeRelTaskPlanTemplateService', cmTypeRelTaskPlanTemplateService.factory);

export default cmTypeRelTaskPlanTemplate;
