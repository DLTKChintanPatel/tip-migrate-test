// LINT_TAG 3A52D99D08872521E77D0CA24577B866240F1236CCAE326CC686491EA6FB8A63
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