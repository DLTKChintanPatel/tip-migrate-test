// LINT_TAG AA55F7EB41EE6820FE45A6C0273419C1C5C3C3B12309A8C32155BF73DBA56E46
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riskAssessmentLevelComponent from './caRiskAssessmentLevel.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import riskAssessmentLevelService from './caRiskAssessmentLevel.svc';
import riskAssessmentLevelQuery from './caRiskAssessmentLevelQuery/caRiskAssessmentLevelQuery';
import riskAssessmentLevelList from './caRiskAssessmentLevelList/caRiskAssessmentLevelList';
import riskAssessmentLevelFormView from './caRiskAssessmentLevelFormView/caRiskAssessmentLevelFormView';
import riskAssessmentLevelDomain from './caRiskAssessmentLevel.domain';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

import 'angular-ui-sortable';

let riskAssessmentLevel = angular.module('app.cariskassessmentlevel', [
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
            .state('app.cariskassessmentlevel', {
                "abstract": true,
                "url":      '/cariskassessmentlevel',
                "template": '<cariskassessmentlevel></cariskassessmentlevel>'
            });
    })
    .directive('cariskassessmentlevel', riskAssessmentLevelComponent)
    .factory('cariskassessmentleveldomain', riskAssessmentLevelDomain.factory)
    .factory('cariskassessmentlevelservice', riskAssessmentLevelService.factory);
export default riskAssessmentLevel;
