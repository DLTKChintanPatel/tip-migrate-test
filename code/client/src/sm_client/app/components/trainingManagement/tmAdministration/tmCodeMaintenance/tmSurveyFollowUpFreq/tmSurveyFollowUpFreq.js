// LINT_TAG 75747EE7CB814F978F205EE449049B0933B36E8F8C507180F2675A86D5180FDB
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