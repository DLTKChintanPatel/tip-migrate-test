// LINT_TAG C79AA2EAD288228F7044FB0457479E0C3C971E52B1A4C3C25C3F31E62E131CA8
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