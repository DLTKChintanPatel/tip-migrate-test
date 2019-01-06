// LINT_TAG A23BC815131887C081EA651C735E12A01A2EFAB13CD370BA48CC2188CFCC389D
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