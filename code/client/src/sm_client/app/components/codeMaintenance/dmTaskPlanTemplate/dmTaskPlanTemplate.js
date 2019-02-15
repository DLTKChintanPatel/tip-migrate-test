// LINT_TAG 9EAA97A54277760DB6FDEC22612CDEFC8C69F0F0DFF997A01C30C9C5235A6B53
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import dmTaskPlanTemplateComponent from './dmTaskPlanTemplate.component.js';
import dmTaskPlanTemplateDomain from './dmTaskPlanTemplate.domain';
import dmTaskPlanTemplateService from './dmTaskPlanTemplate.svc';
import 'angular-ui-sortable';
import dmTaskPlanTemplateQuery from './dmTaskPlanTemplateQuery/dmTaskPlanTemplateQuery';
import dmTaskPlanTemplateList from './dmTaskPlanTemplateList/dmTaskPlanTemplateList';
import dmTaskPlanTemplateResult from './dmTaskPlanTemplateResult/dmTaskPlanTemplateResult';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';


let dmTaskPlanTemplate = angular.module('app.dmtaskplantemplate', [
        'ui.router',
        'ui.bootstrap',
        dmTaskPlanTemplateList.name,
        dmTaskPlanTemplateQuery.name,
        dmTaskPlanTemplateResult.name,
        messageDialogBox.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmtaskplantemplate', {
                "abstract": true,
                "url": '/dmtaskplantemplate',
                "template": '<dmtaskplantemplate></dmtaskplantemplate>'
            });
    })
    .directive('dmtaskplantemplate', dmTaskPlanTemplateComponent)
    .factory('dmTaskPlanTemplateDomain', dmTaskPlanTemplateDomain.factory)
    .factory('dmTaskPlanTemplateService', dmTaskPlanTemplateService.factory);
export default dmTaskPlanTemplate;
