// LINT_TAG 9FBA906EFE16954BD1C0002A0CEFE046E78A7F6632D82206BA131A247CC0903F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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