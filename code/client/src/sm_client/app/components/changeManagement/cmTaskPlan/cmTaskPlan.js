// LINT_TAG 4CFC027A890F0CC6B2FDE4FD7978AF56E659D6530DE8AE6B76FB7E89DCDD80F2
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
import cmStatusPresentationModal from "./cmStatusPresentationModal/cmStatusPresentationModal";

let cmTaskPlan = angular.module('cmTaskPlan', [
    'dx',
    'ui.router',
    'ui.bootstrap',
    'ngSanitize',
    ZoomMemoForm.name,
    Grid.name,
    dmTaskCodeFindFormModule.name,
    cmStatusPresentationModal.name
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
