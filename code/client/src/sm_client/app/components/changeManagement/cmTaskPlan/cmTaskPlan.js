// LINT_TAG 8658E117FFE7B3AB3CAD5C02DE844220A4436264C56DBE036B322D57B1845CD0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../grid/grid';
import * as dx from 'DevExpress/dist/js/dx.all';
import cmTaskPlanComponent from './cmTaskPlan.component.js';
import CmTaskPlanService from './cmTaskPlan.svc';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import dmTaskCodeFindFormModule from '../../common/dmTaskCodeFindForm/dmTaskCodeFindForm';

let cmTaskPlan = angular.module('cmTaskPlan', [
    'dx',
    'ui.router',
    'ui.bootstrap',
    'ngSanitize',
    ZoomMemoForm.name,
    Grid.name,
    dmTaskCodeFindFormModule.name,
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.changemanagement.cmtaskplan', {
        "url":      '/cmtaskplan',
        "template": '<cmtaskplan></cmtaskplan>'
    });
})
    .directive('cmtaskplan', cmTaskPlanComponent)
    .factory('cmTaskPlanService', CmTaskPlanService.factory);

export default cmTaskPlan;
