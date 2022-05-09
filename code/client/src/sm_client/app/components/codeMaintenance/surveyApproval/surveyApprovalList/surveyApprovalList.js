// LINT_TAG 5D3FC1508D4D0E67902E68738E075971D2677BB5FFF9FC9D25F6DE98951EE02B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import surveyApprovalListComponent from './surveyApprovalList.component';
import surveyApprovalListService from './surveyApprovalList.svc';

let surveyApprovalList = angular.module('surveyApprovalList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.surveyapproval.surveyapprovallist', {
                "url":      '/surveyapprovallist',
                "template": '<surveyapprovallist></surveyapprovallist>'
            });
    })
    .directive('surveyapprovallist', surveyApprovalListComponent)
    .factory('surveyApprovalListService', surveyApprovalListService.factory);

export default surveyApprovalList;