// LINT_TAG 215B4439863A1FDEDEAA7451F1D3FECFA650345A84F53084416643EFF35DB042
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
