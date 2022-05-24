// LINT_TAG 1B9F3D339F019DDC936E7E5FABCFEF9D5C121C9D9049816C06900D6C2C028994
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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