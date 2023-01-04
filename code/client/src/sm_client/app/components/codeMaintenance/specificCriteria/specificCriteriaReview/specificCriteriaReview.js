'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import specificCriteriaReviewComponent from './specificCriteriaReview.component';
import specificCriteriaReviewService from './specificCriteriaReview.svc';

let specificCriteriaReview = angular.module('specificCriteriaReview', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.specificcriteria.specificcriteriareview', {
                url: '/specificcriteriareview',
                template: '<specificcriteriareview></specificcriteriareview>'
            });
    })
.directive('specificcriteriareview', specificCriteriaReviewComponent)
.factory('specificCriteriaReviewService', specificCriteriaReviewService.factory);

export default specificCriteriaReview;
