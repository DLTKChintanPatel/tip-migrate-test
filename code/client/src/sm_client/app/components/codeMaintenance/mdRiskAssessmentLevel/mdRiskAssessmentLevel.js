// LINT_TAG AA55F7EB41EE6820FE45A6C0273419C1C5C3C3B12309A8C32155BF73DBA56E46
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riskAssessmentLevelComponent from './mdRiskAssessmentLevel.component';
import riskAssessmentLevelService from './mdRiskAssessmentLevel.svc';
import riskAssessmentLevelQuery from './mdRiskAssessmentLevelQuery/mdRiskAssessmentLevelQuery';
import riskAssessmentLevelList from './mdRiskAssessmentLevelList/mdRiskAssessmentLevelList';
import riskAssessmentLevelFormView from './mdRiskAssessmentLevelFormView/mdRiskAssessmentLevelFormView';
import riskAssessmentLevelDomain from './mdRiskAssessmentLevel.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';

let riskAssessmentLevel = angular.module('app.mdriskassessmentlevel', [
    'ui.router',
    'ui.bootstrap',
    riskAssessmentLevelQuery.name,
    riskAssessmentLevelList.name,
    riskAssessmentLevelFormView.name,
    messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.mdriskassessmentlevel', {
                "abstract": true,
                "url":      '/mdriskassessmentlevel',
                "template": '<mdriskassessmentlevel></mdriskassessmentlevel>'
            });
    })
    .directive('mdriskassessmentlevel', riskAssessmentLevelComponent)
    .factory('mdriskassessmentleveldomain', riskAssessmentLevelDomain.factory)
    .factory('mdriskassessmentlevelservice', riskAssessmentLevelService.factory);
export default riskAssessmentLevel;
