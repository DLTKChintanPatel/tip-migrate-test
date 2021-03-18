// LINT_TAG BB290F22AF5CC3B8A3AAD6AABE657A4BBFB198F84A17ABAA2AFA410380423275
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../grid/grid';
import * as dx from 'DevExpress/dist/js/dx.all';
import fmeTaskPlanComponent from './fmeTaskPlan.component';
import FmeTaskPlanService from './fmeTaskPlan.svc';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';

let fmeTaskPlan = angular.module('fmeTaskPlan', [
    'dx',
    'ui.router',
    'ui.bootstrap',
    'ngSanitize',
    'linkedcacreationprompt',
    ZoomMemoForm.name,
    Grid.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.failuremodeeffects.fmetaskplan', {
        "url":      '/fmetaskplan',
        "template": '<fmetaskplan></fmetaskplan>'
    });
})
    .directive('fmetaskplan', fmeTaskPlanComponent)
    .factory('fmeTaskPlanService', FmeTaskPlanService.factory);

export default fmeTaskPlan;
