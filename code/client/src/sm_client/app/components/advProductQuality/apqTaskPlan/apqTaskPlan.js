// LINT_TAG E08713904D7B4ABAF3104BDD7E059D2234EC9C08B03ADF41C40B860ED7947872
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
import dmTaskCodeFindFormModule from '../../common/dmTaskCodeFindForm/dmTaskCodeFindForm';

let apqTaskPlan = angular.module('apqTaskPlan', [
    'dx',
    'ui.router',
    'ui.bootstrap',
    'ngSanitize',
    ZoomMemoForm.name,
    Grid.name,
    dmTaskCodeFindFormModule.name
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
