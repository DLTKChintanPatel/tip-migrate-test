// LINT_TAG D9EA170890968B15ED4A048E2ECDA9F1B7B0805CDAA0707A33971EBD4D8691F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import riSpecificCriteriaReviewComponent from './riSpecificCriteriaReview.component';
import riSpecificCriteriaReviewService from './riSpecificCriteriaReview.svc';

let riSpecificCriteriaReview = angular.module('riSpecificCriteriaReview', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.rispecificcriteria.rispecificcriteriareview', {
                url: '/rispecificcriteriareview',
                template: '<rispecificcriteriareview></rispecificcriteriareview>'
            });
    })
.directive('rispecificcriteriareview', riSpecificCriteriaReviewComponent)
.factory('riSpecificCriteriaReviewService', riSpecificCriteriaReviewService.factory);

export default riSpecificCriteriaReview;
