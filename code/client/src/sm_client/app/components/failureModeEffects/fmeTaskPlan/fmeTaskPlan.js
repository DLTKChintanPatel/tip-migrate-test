// LINT_TAG 28229442F3421E63F1F860B0F2F8DAFDD663B6DE712DD3A3A3754AF68814BA27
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
import dmTaskCodeFindFormModule from '../../common/dmTaskCodeFindForm/dmTaskCodeFindForm';
import fmeStatusPresentationModal from "./fmeStatusPresentationModal/fmeStatusPresentationModal";

let fmeTaskPlan = angular.module('fmeTaskPlan', [
    'dx',
    'ui.router',
    'ui.bootstrap',
    'ngSanitize',
    ZoomMemoForm.name,
    Grid.name,
    dmTaskCodeFindFormModule.name,
    fmeStatusPresentationModal.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.advproductquality.fmetaskplan', {
        "url":      '/fmetaskplan',
        "template": '<fmetaskplan></fmetaskplan>'
    });
})
    .directive('fmetaskplan', fmeTaskPlanComponent)
    .factory('fmeTaskPlanService', FmeTaskPlanService.factory);

export default fmeTaskPlan;
