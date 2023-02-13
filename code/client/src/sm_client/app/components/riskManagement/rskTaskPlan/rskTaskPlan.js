// LINT_TAG 7D94F80F0AEFF070E4D72B8DF453DE183CD90C6E15BD3699FDA4B8B50F13D701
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
