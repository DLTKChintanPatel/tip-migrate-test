// LINT_TAG D19F9B63C3F56E228ED3264907CA9443B339CE697432C2EE11B8412D4C3AEA84
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../grid/grid';
import caTaskPlanComponent from './caTaskPlan.component';
import caTaskPlanService from './caTaskPlan.svc';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import loginIdFindForm from '../../common/loginIdFindForm/loginIdFindForm';

let caTaskPlan = angular.module('caTaskPlan', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'zoommemoform', 'infodrilldownform',
    loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.correctiveaction.cataskplan', {
                "url":    '/cataskplan',
                "params": {
                    "currentLetter":  null,
                    "fromState":      null,
                    "screenReadOnly": null
                },
                "template": '<cataskplan></cataskplan>'
            });
    })
    .directive('cataskplan', caTaskPlanComponent)
    .factory('caTaskPlanService', caTaskPlanService.factory);

export default caTaskPlan;
