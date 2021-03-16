// LINT_TAG A4B819364E78C532789FE5E2E0C3269B0123D3EF6D6A60B6DC30086431009ED0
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
    $stateProvider.state('app.failuremodeeffects.fmetaskplan', {
        "url":      '/fmetaskplan',
        "template": '<fmetaskplan></fmetaskplan>'
    });
})
    .directive('fmetaskplan', fmeTaskPlanComponent)
    .factory('fmeTaskPlanService', FmeTaskPlanService.factory);

export default fmeTaskPlan;
