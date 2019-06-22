// LINT_TAG FB49509339DD1EE7197E27E89F75AF609987D5FBF17CFF0B868163A708780968
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riskAssessmentLevelComponent from './caRiskAssessmentLevel.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
                abstract: true,
                url: '/cariskassessmentlevel',
                template: '<cariskassessmentlevel></cariskassessmentlevel>'
            });
    })
.directive('cariskassessmentlevel', riskAssessmentLevelComponent)
.factory('cariskassessmentleveldomain', riskAssessmentLevelDomain.factory)
.factory('cariskassessmentlevelservice', riskAssessmentLevelService.factory);
export default riskAssessmentLevel;
