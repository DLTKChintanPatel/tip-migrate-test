// LINT_TAG 9C58C7F10ACE3B8A6ACDD308A2B8C1BC4C739D268A870C1BEC254B91AE407099
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import grid from '../../grid/grid';
import * as dx from 'DevExpress/dist/js/dx.all';
import cmTaskPlanComponent from './cmTaskPlan.component.js';
import cmTaskPlanService from './cmTaskPlan.svc';
import zoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import dmTaskCodeFindFormModule from '../../common/dmTaskCodeFindForm/dmTaskCodeFindForm';

let cmTaskPlan = angular.module('cmTaskPlan', [
    'dx',
    'ui.router',
    'ui.bootstrap',
    'ngSanitize',
    zoomMemoForm.name,
    grid.name,
    dmTaskCodeFindFormModule.name,
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.changemanagement.cmtaskplan', {
        "url":      '/cmtaskplan',
        "template": '<cmtaskplan></cmtaskplan>'
    });
})
    .directive('cmtaskplan', cmTaskPlanComponent)
    .factory('cmTaskPlanService', cmTaskPlanService.factory);

export default cmTaskPlan;
