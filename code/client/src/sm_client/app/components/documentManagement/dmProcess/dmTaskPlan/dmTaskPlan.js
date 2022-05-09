// LINT_TAG A747E0ED9240C486F96CDB16008FCA5C5748339FF9A3DADF1F3325E02AEC6650
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import ZoomMemoForm from '../../../common/zoomMemoForm/zoomMemoForm';
import LoginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';
import dmTaskPlanService from './dmTaskPlan.svc';
import dmTaskPlanComponent from './dmTaskPlan.component';
import dmTaskCodeFindFormModule from '../../../common/dmTaskCodeFindForm/dmTaskCodeFindForm';

let dmTaskPlan = angular.module('dmTaskPlan', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'zoommemoform', 'loginidfindform', dmTaskCodeFindFormModule.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentmanagement.dmprocess.dmtaskplan', {
                "url":    '/dmtaskplan',
                "params": {
                    "currentLetter":    null,
                    "fromState":        null,
                    "lineNumber":       null,
                    "recordIsViewOnly": false
                },
                "template": '<dmtaskplan></dmtaskplan>'
            });
    })
    .directive('dmtaskplan', dmTaskPlanComponent)
    .factory('dmTaskPlanService', dmTaskPlanService.factory);

export default dmTaskPlan;
