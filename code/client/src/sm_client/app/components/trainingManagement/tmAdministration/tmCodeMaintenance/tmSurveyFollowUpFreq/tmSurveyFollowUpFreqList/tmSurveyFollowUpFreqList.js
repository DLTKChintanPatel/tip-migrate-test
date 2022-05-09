// LINT_TAG 98B7444DE9A0E9F6265191F9DF831BEF57FB73D5A2EFCB7166CC6F9582590160
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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