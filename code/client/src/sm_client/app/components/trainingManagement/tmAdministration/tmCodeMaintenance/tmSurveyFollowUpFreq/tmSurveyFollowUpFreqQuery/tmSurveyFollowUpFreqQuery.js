// LINT_TAG AF40A7499E86A90D5B42DE28E6D5020C06C5A80C4AB233BB63DF52D916C5FDA4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmSurveyFollowUpFreqQueryComponent from './tmSurveyFollowUpFreqQuery.component';
import tmSurveyFollowUpFreqQueryService from './tmSurveyFollowUpFreqQuery.svc';

let tmSurveyFollowUpFreqQuery = angular.module('tmSurveyFollowUpFreqQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider 
            .state('app.trainingmanagement.tmsurveyfollowupfreq.tmsurveyfollowupfreqquery', {
                url: '/tmsurveyfollowupfreqquery',
                template: '<tmsurveyfollowupfreqquery></tmsurveyfollowupfreqquery>'
            });
    })
.directive('tmsurveyfollowupfreqquery', tmSurveyFollowUpFreqQueryComponent)
.factory('tmSurveyFollowUpFreqQueryService', tmSurveyFollowUpFreqQueryService.factory);

export default tmSurveyFollowUpFreqQuery;