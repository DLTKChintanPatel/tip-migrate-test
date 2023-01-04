// LINT_TAG 63111FB5AC9834A7061BCC4EEF3B5A3C0C5B83F7E2EE7151F7DD8FE9500E11E1
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import grid from '../../grid/grid';
import * as dx from 'devextreme/dist/js/dx.all';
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
