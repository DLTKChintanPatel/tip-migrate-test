// LINT_TAG FB6E3813465DC777A5EE1E71C3EFA2D3F09EA26B690C1D8957B92E2ED2DD9418
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
