// LINT_TAG 4381FB36CDB792C7B43185B4F2CB4A944CA77099E6DF703D5520936DE74EA2E4
'use strict';
import 'angular-ui';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../../grid/grid';
import TipqaUi from '../../../../common/tipqaUi/tipqaUi';
import TipAdminUIDrawer from '../../../../common/adminUiDrawer/adminUiDrawer';
import ipCommonCriteriaReviewService from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaReview/ipCommonCriteriaReview.svc';
import controller from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaReview/ipCommonCriteriaReview.controller';
import template from '../../../../ipInspect/ipCommonCriteria/ipCommonCriteriaReview/ipCommonCriteriaReview.html!text';

let ipCommonCriteriaReviewComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

let ipCommonCriteriaReview = angular.module( 'sfeipcommoncriteriareview', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.shopfloorexecution.sfeipinspect.sfeipcommoncriteria.sfeipcommoncriteriareview', {
                "url":      '/sfeipcommoncriteriareview',
                "template": '<sfeipcommoncriteriareview></sfeipcommoncriteriareview>'
            } );
    } )
    .directive( 'sfeipcommoncriteriareview', ipCommonCriteriaReviewComponent )
    .factory('ipCommonCriteriaReviewService', ipCommonCriteriaReviewService.factory);

export default ipCommonCriteriaReview;