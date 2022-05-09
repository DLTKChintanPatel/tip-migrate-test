// LINT_TAG 83258D32BCA399BB5F093B994BB3B1248D1406DAA021F0CFFC3B2BC1E9DD897F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import surveyApprovalFormViewComponent from './surveyApprovalFormView.component';
import surveyApprovalFormViewService from './surveyApprovalFormView.svc';

let surveyApprovalFormView = angular.module('surveyApprovalFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.surveyapproval.surveyapprovalformview', {
                "url":      '/surveyapprovalformview',
                "template": '<surveyapprovalformview></surveyapprovalformview>'
            });
    })
    .directive('surveyapprovalformview', surveyApprovalFormViewComponent)
    .factory('surveyApprovalFormViewService', surveyApprovalFormViewService.factory);

export default surveyApprovalFormView;