// LINT_TAG 3D0C327AF6FD45501E3E86C389146BBBD441BB204EE7B9B6A588C5A400E62E5B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import fmeTaskPlanTemplateComponent from './fmeTaskPlanTemplate.component.js';
import fmeTaskPlanTemplateDomain from './fmeTaskPlanTemplate.domain.js';
import fmeTaskPlanTemplateService from './fmeTaskPlanTemplate.svc';
import 'angular-ui-sortable';
import fmeTaskPlanTemplateQuery from './fmeTaskPlanTemplateQuery/fmeTaskPlanTemplateQuery.js';
import fmeTaskPlanTemplateList from './fmeTaskPlanTemplateList/fmeTaskPlanTemplateList.js';
import fmeTaskPlanTemplateResult from './fmeTaskPlanTemplateResult/fmeTaskPlanTemplateResult.js';
import messageDialogBox from '../../messageDialogBox/messageDialogBox.js';

let fmeTaskPlanTemplate = angular.module('app.fmetaskplantemplate', [
    'ui.router',
    'ui.bootstrap',
    fmeTaskPlanTemplateList.name,
    fmeTaskPlanTemplateQuery.name,
    fmeTaskPlanTemplateResult.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fmetaskplantemplate', {
                "abstract": true,
                "url":      '/fmetaskplantemplate',
                "template": '<fmetaskplantemplate></fmetaskplantemplate>',
                "params":   {
                    "accessType": null,
                    "module":     null
                }
            });
    })
    .directive('fmetaskplantemplate', fmeTaskPlanTemplateComponent)
    .factory('fmeTaskPlanTemplateDomain', fmeTaskPlanTemplateDomain.factory)
    .factory('fmeTaskPlanTemplateService', fmeTaskPlanTemplateService.factory);
export default fmeTaskPlanTemplate;
