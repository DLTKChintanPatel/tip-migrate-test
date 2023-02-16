// LINT_TAG 1B8CDFE6BBEAAADF2B174060127C641B7B6780F3C4B2A24473DD61DCE8EB3FC3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../grid/grid';
import * as dx from 'devextreme/dist/js/dx.all';
import rskTaskPlanComponent from './rskTaskPlan.component';
import RskTaskPlanService from './rskTaskPlan.svc';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import linkedCaCreationPromptModule from '../../common/linkedCaCreationPrompt/linkedCaCreationPrompt';

let rskTaskPlan = angular.module('rskTaskPlan', [
    'dx',
    'ui.router',
    'ui.bootstrap',
    'ngSanitize',
    linkedCaCreationPromptModule.name,
    ZoomMemoForm.name,
    Grid.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.riskmanagement.rsktaskplan', {
        "url":      '/rsktaskplan',
        "template": '<rsktaskplan></rsktaskplan>'
    });
})
    .directive('rsktaskplan', rskTaskPlanComponent)
    .factory('rskTaskPlanService', RskTaskPlanService.factory);

export default rskTaskPlan;
