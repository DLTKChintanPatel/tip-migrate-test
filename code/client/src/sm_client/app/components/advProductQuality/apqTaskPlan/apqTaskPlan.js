// LINT_TAG 146A2C3BABFAE1FC4EBFDF2FF73A743877F6165FF9A1378BA05ADC4B975BE2FF
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../grid/grid';
import * as dx from 'devextreme/dist/js/dx.all';
import apqTaskPlanComponent from './apqTaskPlan.component.js';
import ApqTaskPlanService from './apqTaskPlan.svc';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import dmTaskCodeFindFormModule from '../../common/dmTaskCodeFindForm/dmTaskCodeFindForm';
import apqStatusPresentationModal from "./apqStatusPresentationModal/apqStatusPresentationModal";

let apqTaskPlan = angular.module('apqTaskPlan', [
    'dx',
    'ui.router',
    'ui.bootstrap',
    'ngSanitize',
    ZoomMemoForm.name,
    Grid.name,
    dmTaskCodeFindFormModule.name,
    apqStatusPresentationModal.name
]).config(($stateProvider, $urlRouterProvider) => {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.advproductquality.apqtaskplan', {
        "url":      '/apqtaskplan',
        "template": '<apqtaskplan></apqtaskplan>'
    });
})
    .directive('apqtaskplan', apqTaskPlanComponent)
    .factory('apqTaskPlanService', ApqTaskPlanService.factory);

export default apqTaskPlan;
