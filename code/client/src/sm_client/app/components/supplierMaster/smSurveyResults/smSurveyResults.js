// LINT_TAG 4DBAF5C797EB1D0D76CE6A8779C709DE398DBD0D4B927F3EEC6731FC6870DD58
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import smSurveyResultsComponent from './smSurveyResults.component';
import smSurveyResultsService from './smSurveyResults.svc';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import ZoomMemoForm from '../../common/zoomMemoForm/zoomMemoForm';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import surveyApprovalFindForm from '../../common/surveyApprovalFindForm/surveyApprovalFindForm';

let smSurveyResults = angular.module('smSurveyResults', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'zoommemoform', 'infodrilldownform', surveyApprovalFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.suppliermaster.smsurveyresults', {
                "url":      '/smsurveyresults',
                "template": '<smsurveyresults></smsurveyresults>',
                "params":   {
                    "smType": null   //Used on create of new CA
                },
            });
    })
    .directive('smsurveyresults', smSurveyResultsComponent)
    .factory('smSurveyResultsService', smSurveyResultsService.factory);

export default smSurveyResults;