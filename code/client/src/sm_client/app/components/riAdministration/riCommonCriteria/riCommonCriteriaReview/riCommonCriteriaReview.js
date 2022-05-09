// LINT_TAG C76639AA2796305400B8CB17C53F5CBACD8911F891DD4441378CCA2F5D583FBF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
