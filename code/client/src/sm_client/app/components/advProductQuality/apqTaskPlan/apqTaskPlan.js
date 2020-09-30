// LINT_TAG C793C9E31482BDD204D9962112CDB801835086FAB84CB1C6EDF915B4012CD4B8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import Grid from '../../grid/grid';
import * as dx from 'DevExpress/dist/js/dx.all';
import apqTaskPlanComponent from './apqTaskPlan.component.js';
import ApqTaskPlanService from './apqTaskPlan.svc';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';

let apqTaskPlan = angular.module('apqTaskPlan', [
    'dx',
    'ui.router',
    'ui.bootstrap',
    'ngSanitize',
    ZoomMemoForm.name,
    Grid.name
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
