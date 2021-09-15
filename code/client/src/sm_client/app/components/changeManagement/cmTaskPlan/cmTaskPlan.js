// LINT_TAG AD56CDD39585C35B441C79620AF3A85E6963B5AE4F750764BD8B488002F83E3E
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
// import cmStatusPresentationModal from "./cmStatusPresentationModal/cmStatusPresentationModal";

let cmTaskPlan = angular.module('cmTaskPlan', [
    'dx',
    'ui.router',
    'ui.bootstrap',
    'ngSanitize',
    ZoomMemoForm.name,
    Grid.name,
    dmTaskCodeFindFormModule.name,
    // cmStatusPresentationModal.name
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
