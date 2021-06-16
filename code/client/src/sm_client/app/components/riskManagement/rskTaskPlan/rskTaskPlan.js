// LINT_TAG BB290F22AF5CC3B8A3AAD6AABE657A4BBFB198F84A17ABAA2AFA410380423275
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../grid/grid';
import * as dx from 'DevExpress/dist/js/dx.all';
import rskTaskPlanComponent from './rskTaskPlan.component';
import RskTaskPlanService from './rskTaskPlan.svc';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';

let rskTaskPlan = angular.module('rskTaskPlan', [
    'dx',
    'ui.router',
    'ui.bootstrap',
    'ngSanitize',
    'linkedcacreationprompt',
    ZoomMemoForm.name,
    Grid.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.failuremodeeffects.rsktaskplan', {
        "url":      '/rsktaskplan',
        "template": '<rsktaskplan></rsktaskplan>'
    });
})
    .directive('rsktaskplan', rskTaskPlanComponent)
    .factory('rskTaskPlanService', RskTaskPlanService.factory);

export default rskTaskPlan;
