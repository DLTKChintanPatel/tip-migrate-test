// LINT_TAG D2BAA2319CD1CC42990FF0A6B4AD1CD5C2C7ABA028056FF3B698B5B80F9B4886
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tmSurveyFollowUpFreqComponent from './tmSurveyFollowUpFreq.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import tmSurveyFollowUpFreqService from './tmSurveyFollowUpFreq.svc';
import tmSurveyFollowUpFreqQuery from './tmSurveyFollowUpFreqQuery/tmSurveyFollowUpFreqQuery';
import tmSurveyFollowUpFreqList from './tmSurveyFollowUpFreqList/tmSurveyFollowUpFreqList';
import tmSurveyFollowUpFreqFormView from './tmSurveyFollowUpFreqFormView/tmSurveyFollowUpFreqFormView';
import tmSurveyFollowUpFreqDomain from './tmSurveyFollowUpFreq.domain';

import 'angular-ui-sortable';

let tmSurveyFollowUpFreq = angular.module('tmsurveyfollowupfreq', [
    'ui.router',
    'ui.bootstrap',
    tmSurveyFollowUpFreqQuery.name,
    tmSurveyFollowUpFreqList.name,
    tmSurveyFollowUpFreqFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmsurveyfollowupfreq', {
                abstract: false,
                url: '/tmsurveyfollowupfreq',
                params: {
                    accessType: null,
                },
                template: '<tmsurveyfollowupfreq></tmsurveyfollowupfreq>'
            });
    })
.directive('tmsurveyfollowupfreq', tmSurveyFollowUpFreqComponent)
.factory('tmsurveyfollowupfreqdomain', tmSurveyFollowUpFreqDomain.factory)
.factory('tmsurveyfollowupfreqservice', tmSurveyFollowUpFreqService.factory)
export default tmSurveyFollowUpFreq;