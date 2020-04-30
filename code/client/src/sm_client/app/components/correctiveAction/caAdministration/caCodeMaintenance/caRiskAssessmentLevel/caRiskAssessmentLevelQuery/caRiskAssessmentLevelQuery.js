// LINT_TAG 81758D2570EB81F34809E0291616820F7994100123ADD0888C5950B64A36AAAC
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import riskAssessmentLevelQueryComponent from './caRiskAssessmentLevelQuery.component';
import caRiskAssessmentLevelQueryService from './caRiskAssessmentLevelQuery.svc';

let riskAssessmentLevelQuery = angular.module('riskAssessmentLevelQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cariskassessmentlevel.cariskassessmentlevelquery', {
                url: '/cariskassessmentlevelquery',
                template: '<cariskassessmentlevelquery></cariskassessmentlevelquery>'
            });
    })
.directive('cariskassessmentlevelquery', riskAssessmentLevelQueryComponent)
.factory('caRiskAssessmentLevelQueryService', caRiskAssessmentLevelQueryService.factory);

export default riskAssessmentLevelQuery;
