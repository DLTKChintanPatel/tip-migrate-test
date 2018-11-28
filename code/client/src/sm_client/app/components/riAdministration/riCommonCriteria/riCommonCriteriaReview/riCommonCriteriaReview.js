// LINT_TAG C45699FA7836407F2943B5D57C5DCB534946A13952EABA2F54DADEE7C96833D3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import riCommonCriteriaReviewComponent from './riCommonCriteriaReview.component';
import riCommonCriteriaReviewService from './riCommonCriteriaReview.svc';

let riCommonCriteriaReview = angular.module('riCommonCriteriaReview', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ricommoncriteria.ricommoncriteriareview', {
                url: '/ricommoncriteriareview',
                template: '<ricommoncriteriareview></ricommoncriteriareview>'
            });
    })
.directive('ricommoncriteriareview', riCommonCriteriaReviewComponent)
.factory('riCommonCriteriaReviewService', riCommonCriteriaReviewService.factory);

export default riCommonCriteriaReview;
