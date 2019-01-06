// LINT_TAG 69812848C9A3FFE5C0825A01E59CD214DFD15C79FCE51B84F13EF591A1DC9D31
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmSurveyFollowUpFreqListComponent from './tmSurveyFollowUpFreqList.component';
import tmSurveyFollowUpFreqListService from './tmSurveyFollowUpFreqList.svc';

let tmSurveyFollowUpFreqList = angular.module('tmSurveyFollowUpFreqList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmsurveyfollowupfreq.tmsurveyfollowupfreqlist', {
                url: '/tmsurveyfollowupfreqlist',
                template: '<tmsurveyfollowupfreqlist></tmsurveyfollowupfreqlist>'
            });
    })
.directive('tmsurveyfollowupfreqlist', tmSurveyFollowUpFreqListComponent)
.factory('tmSurveyFollowUpFreqListService', tmSurveyFollowUpFreqListService.factory);

export default tmSurveyFollowUpFreqList;