// LINT_TAG FDB94DDE740DAD8014D8B08D956E039E0A42F720213BDDE84C7D5F2A9186956F
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import apqTypeRelTaskPlanTemplateComponent from './apqTypeRelTaskPlanTemplate.component';
import apqTypeRelTaskPlanTemplateService from './apqTypeRelTaskPlanTemplate.svc';
// import caTaskPlanTemplateFindFormModule from '../../../../../../common/caTaskPlanTemplateFindForm/caTaskPlanTemplateFindForm';

let apqTypeRelTaskPlanTemplate = angular.module('apqTypeRelTaskPlanTemplate', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid',
    // caTaskPlanTemplateFindFormModule.name // TODO: apqTaskPlanTemplate Find Form ?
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
