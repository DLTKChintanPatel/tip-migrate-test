// LINT_TAG 5AA96236EA64440D63D0397D5DBC5311CB8BAF8E4CB3A53E3C12573665326DFA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import Grid from '../../../../../grid/grid';
import riskAssessmentLevelListComponent from './caRiskAssessmentLevelList.component';
import caRiskAssessmentLevelListService from './caRiskAssessmentLevelList.svc';

let riskAssessmentLevelList = angular.module('riskAssessmentLevelList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cariskassessmentlevel.cariskassessmentlevellist', {
                url: '/cariskassessmentlevellist',
                template: '<cariskassessmentlevellist></cariskassessmentlevellist>'
            });
    })
.directive('cariskassessmentlevellist', riskAssessmentLevelListComponent)
.factory('caRiskAssessmentLevelListService', caRiskAssessmentLevelListService.factory);

export default riskAssessmentLevelList;
