// LINT_TAG A435CA1ABEF42615121F5AB92ED61E19F984E6967217AD5134ACED5543E2E623
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riskAssessmentLevelFormViewComponent from './mdRiskAssessmentLevelFormView.component';
import mdRiskAssessmentLevelFormViewService from './mdRiskAssessmentLevelFormView.svc';

let riskAssessmentLevelFormView = angular.module('riskAssessmentLevelFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.mdriskassessmentlevel.mdriskassessmentlevelformview', {
                url: '/mdriskassessmentlevelformview',
                params: {
                    redirectToState: null
                },
                template: '<mdriskassessmentlevelformview></mdriskassessmentlevelformview>'
            });
    })
.directive('mdriskassessmentlevelformview', riskAssessmentLevelFormViewComponent)
.factory('mdRiskAssessmentLevelFormViewService', mdRiskAssessmentLevelFormViewService.factory);

export default riskAssessmentLevelFormView;
