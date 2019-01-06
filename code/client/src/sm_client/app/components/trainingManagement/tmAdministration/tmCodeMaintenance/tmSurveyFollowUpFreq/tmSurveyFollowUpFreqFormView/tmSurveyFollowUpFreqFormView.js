// LINT_TAG 834CC63AC5F8B7D889D5BB480A7151D1524CD9160E57ECD3077B05529E86F44
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../../../grid/grid';
import tmSurveyFollowUpFreqFormViewComponent from './tmSurveyFollowUpFreqFormView.component';
import tmSurveyFollowUpFreqFormViewService from './tmSurveyFollowUpFreqFormView.svc';

let tmSurveyFollowUpFreqFormView = angular.module('tmSurveyFollowUpFreqFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.trainingmanagement.tmsurveyfollowupfreq.tmsurveyfollowupfreqformview', {
                url: '/tmsurveyfollowupfreqformview',
                template: '<tmsurveyfollowupfreqformview></tmsurveyfollowupfreqformview>'
            });
    })
.directive('tmsurveyfollowupfreqformview', tmSurveyFollowUpFreqFormViewComponent)
.factory('tmSurveyFollowUpFreqFormViewService', tmSurveyFollowUpFreqFormViewService.factory);

export default tmSurveyFollowUpFreqFormView;